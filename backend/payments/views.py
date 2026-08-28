import razorpay

from django.conf import settings
from django.db import transaction
from decimal import Decimal

from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from bookings.models import Booking
from .models import Payment


# ==========================================================
# CREATE RAZORPAY ORDER
# ==========================================================

class CreateOrderView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        try:

            booking_id = request.data.get("booking_id")

            if not booking_id:
                return Response(
                    {
                        "detail": "Booking ID is required."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            # GET BOOKING
            booking = Booking.objects.select_related(
                "service",
                "student"
            ).get(
                id=booking_id
            )

            # SECURITY CHECK
            if booking.student != request.user:
                return Response(
                    {
                        "detail": "You are not allowed to pay for this booking."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

            # SERVICE CHECK
            if not booking.service:
                return Response(
                    {
                        "detail": "No service is attached to this booking."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            # SERVICE PRICE
            service_price = booking.service.price

            if service_price is None:
                return Response(
                    {
                        "detail": "Service price is not available."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            # RUPEES -> PAISE
            amount = int(Decimal(str(service_price)) * Decimal("100"))

            if amount <= 0:
                return Response(
                    {
                        "detail": "Invalid service price."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            print("================================")
            print("SERVICE:", booking.service.name)
            print("SERVICE PRICE:", service_price)
            print("RAZORPAY AMOUNT:", amount)
            print("BOOKING:", booking.id)
            print("================================")

            # RAZORPAY CLIENT
            client = razorpay.Client(
                auth=(
                    settings.RAZORPAY_KEY_ID,
                    settings.RAZORPAY_KEY_SECRET,
                )
            )

            # CREATE ORDER
            order = client.order.create(
                {
                    "amount": amount,
                    "currency": "INR",
                    "payment_capture": 1,
                }
            )

            # SAVE PAYMENT RECORD
            Payment.objects.update_or_create(
                booking=booking,
                defaults={
                    "order_id": order["id"],
                    "amount": service_price,
                    "currency": "INR",
                    "status": "Created",
                }
            )

            return Response(
                {
                    "order_id": order["id"],
                    "amount": amount,
                    "key": settings.RAZORPAY_KEY_ID,
                },
                status=status.HTTP_200_OK
            )

        except Booking.DoesNotExist:

            return Response(
                {
                    "detail": "Booking not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        except Exception as error:

            print("Payment Order Error:", error)

            return Response(
                {
                    "detail": str(error)
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# ==========================================================
# VERIFY RAZORPAY PAYMENT
# ==========================================================

class VerifyPaymentView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        try:

            order_id = request.data.get("order_id")
            payment_id = request.data.get("payment_id")
            signature = request.data.get("signature")

            # CHECK DATA
            if not order_id or not payment_id or not signature:

                return Response(
                    {
                        "detail": "Payment verification data is incomplete."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            print("================================")
            print("VERIFY PAYMENT")
            print("ORDER ID:", order_id)
            print("PAYMENT ID:", payment_id)
            print("SIGNATURE:", signature)
            print("================================")

            # RAZORPAY CLIENT
            client = razorpay.Client(
                auth=(
                    settings.RAZORPAY_KEY_ID,
                    settings.RAZORPAY_KEY_SECRET,
                )
            )

            # VERIFY SIGNATURE
            client.utility.verify_payment_signature(
                {
                    "razorpay_order_id": order_id,
                    "razorpay_payment_id": payment_id,
                    "razorpay_signature": signature,
                }
            )

            # ==================================================
            # FIND PAYMENT
            # ==================================================

            payment = Payment.objects.select_related(
                "booking",
                "booking__student"
            ).filter(
                order_id=order_id,
                booking__student=request.user
            ).first()

            if not payment:

                return Response(
                    {
                        "detail": "Payment record not found."
                    },
                    status=status.HTTP_404_NOT_FOUND
                )

            booking = payment.booking

            # ==================================================
            # SAVE PAYMENT + BOOKING
            # ==================================================

            with transaction.atomic():

                payment.payment_id = payment_id
                payment.status = "Paid"

                payment.save(
                    update_fields=[
                        "payment_id",
                        "status",
                        "updated_at",
                    ]
                )

                booking.status = "Accepted"

                booking.save(
                    update_fields=["status"]
                )

            print(
                "Payment verified successfully for booking:",
                booking.id
            )

            # SUCCESS RESPONSE
            return Response(
                {
                    "success": True,
                    "message": "Payment verified successfully.",
                    "booking_id": booking.id,
                    "payment_id": payment_id,
                    "order_id": order_id,
                    "amount": payment.amount,
                    "status": booking.status,
                    "payment_status": payment.status,
                },
                status=status.HTTP_200_OK
            )

        # ======================================================
        # SIGNATURE ERROR
        # ======================================================

        except razorpay.errors.SignatureVerificationError:

            print(
                "❌ Razorpay Signature Verification Failed"
            )

            return Response(
                {
                    "success": False,
                    "detail": "Payment signature verification failed."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        except Exception as error:

            print(
                "Payment Verification Error:",
                error
            )

            return Response(
                {
                    "success": False,
                    "detail": str(error)
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# ==========================================================
# ADMIN PAYMENT LIST
# ==========================================================

class AdminPaymentListView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        # ADMIN CHECK
        if request.user.role != "admin":

            return Response(
                {
                    "detail": "Admin access required."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        # GET PAYMENTS
        payments = Payment.objects.select_related(
            "booking",
            "booking__student",
            "booking__mentor__user",
            "booking__service"
        ).order_by("-created_at")

        payments_data = []

        total_revenue = 0
        paid_count = 0
        created_count = 0
        failed_count = 0
        refunded_count = 0

        for payment in payments:

            if payment.status == "Paid":
                paid_count += 1
                total_revenue += Decimal(str(payment.amount))

            elif payment.status == "Created":
                created_count += 1

            elif payment.status == "Failed":
                failed_count += 1

            elif payment.status == "Refunded":
                refunded_count += 1

            student = payment.booking.student
            mentor = payment.booking.mentor

            mentor_name = (
                mentor.user.get_full_name()
                or mentor.user.username
                if mentor and mentor.user
                else "N/A"
            )

            payments_data.append({

                "id": payment.id,

                "booking_id": payment.booking.id,

                "student": (
                    student.get_full_name()
                    or student.username
                ),

                "mentor": mentor_name,

                "service": (
                    payment.booking.service.name
                    if payment.booking.service
                    else "N/A"
                ),

                "amount": str(payment.amount),

                "currency": payment.currency,

                "order_id": payment.order_id,

                "payment_id": payment.payment_id,

                "status": payment.status,

                "booking_status": payment.booking.status,

                "created_at": payment.created_at,

                "updated_at": payment.updated_at,
            })

        # RESPONSE
        return Response({

            "total_payments": payments.count(),

            "paid_payments": paid_count,

            "created_payments": created_count,

            "failed_payments": failed_count,

            "refunded_payments": refunded_count,

            "total_revenue": str(total_revenue),

            "payments": payments_data,

        })