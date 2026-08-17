from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from django.shortcuts import get_object_or_404

from .models import Booking
from .serializers import BookingSerializer

from progress.models import StudentProgress
from accounts.models import User
from mentors.models import Mentor
from services.models import Service


# =========================================================
# CREATE BOOKING
# =========================================================

class BookingCreateView(generics.CreateAPIView):

    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):

        booking = serializer.save(
            student=self.request.user
        )

        progress, created = StudentProgress.objects.get_or_create(
            student=self.request.user
        )

        progress.total_sessions += 1
        progress.save()


# =========================================================
# STUDENT BOOKING LIST
# =========================================================

class BookingListView(generics.ListAPIView):

    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Booking.objects.filter(
            student=self.request.user
        ).select_related(
            "student",
            "mentor__user",
            "service"
        ).order_by("-created_at")


# =========================================================
# STUDENT BOOKINGS
# =========================================================

class StudentBookingListView(generics.ListAPIView):

    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Booking.objects.filter(
            student=self.request.user
        ).select_related(
            "student",
            "mentor__user",
            "service"
        ).order_by("-created_at")


# =========================================================
# MENTOR BOOKING LIST
# =========================================================

class MentorBookingListView(generics.ListAPIView):

    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Booking.objects.filter(
            mentor__user=self.request.user
        ).select_related(
            "student",
            "mentor__user",
            "service"
        ).order_by("-created_at")


# =========================================================
# ACCEPT BOOKING
# =========================================================

class AcceptBookingView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):

        booking = get_object_or_404(
            Booking,
            id=pk,
            mentor__user=request.user
        )

        if booking.status != "Pending":

            return Response(
                {
                    "message": f"Booking is already {booking.status}",
                    "status": booking.status
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        booking.status = "Accepted"
        booking.save(update_fields=["status"])

        return Response({
            "message": "Booking Accepted Successfully",
            "status": booking.status
        })


# =========================================================
# REJECT BOOKING
# =========================================================

class RejectBookingView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):

        booking = get_object_or_404(
            Booking,
            id=pk,
            mentor__user=request.user
        )

        if booking.status != "Pending":

            return Response(
                {
                    "message": f"Booking is already {booking.status}",
                    "status": booking.status
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        booking.status = "Rejected"
        booking.save(update_fields=["status"])

        progress, created = StudentProgress.objects.get_or_create(
            student=booking.student
        )

        progress.cancelled_sessions += 1
        progress.save()

        return Response({
            "message": "Booking Rejected Successfully",
            "status": booking.status,
            "cancelled_sessions": progress.cancelled_sessions
        })


# =========================================================
# COMPLETE BOOKING
# =========================================================

class CompleteBookingView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):

        booking = get_object_or_404(
            Booking,
            id=pk,
            mentor__user=request.user
        )

        if booking.status != "Accepted":

            return Response(
                {
                    "message": "Only an Accepted booking can be completed",
                    "status": booking.status
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        booking.status = "Completed"
        booking.save(update_fields=["status"])

        progress, created = StudentProgress.objects.get_or_create(
            student=booking.student
        )

        progress.completed_sessions += 1

        if progress.total_sessions > 0:

            progress.learning_progress = int(
                (
                    progress.completed_sessions
                    / progress.total_sessions
                ) * 100
            )

        else:

            progress.learning_progress = 0

        progress.save()

        return Response({
            "message": "Booking Completed Successfully",
            "status": booking.status,
            "total_sessions": progress.total_sessions,
            "completed_sessions": progress.completed_sessions,
            "cancelled_sessions": progress.cancelled_sessions,
            "learning_progress": progress.learning_progress
        })


# =========================================================
# MENTOR DASHBOARD
# =========================================================

class MentorDashboardView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        queryset = Booking.objects.filter(
            mentor__user=request.user
        )

        return Response({

            "total_bookings": queryset.count(),

            "pending": queryset.filter(
                status="Pending"
            ).count(),

            "accepted": queryset.filter(
                status="Accepted"
            ).count(),

            "rejected": queryset.filter(
                status="Rejected"
            ).count(),

            "completed": queryset.filter(
                status="Completed"
            ).count(),
        })


# =========================================================
# ADMIN BOOKING LIST
# =========================================================

class AdminBookingListView(generics.ListAPIView):

    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        if self.request.user.role != "admin":

            return Booking.objects.none()

        return Booking.objects.select_related(
            "student",
            "mentor__user",
            "service"
        ).order_by("-created_at")


# =========================================================
# ADMIN BOOKING DELETE
# =========================================================

class AdminBookingDeleteView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        # Admin check
        if request.user.role != "admin":

            return Response(
                {
                    "detail": "Admin access required"
                },
                status=status.HTTP_403_FORBIDDEN
            )

        booking = get_object_or_404(
            Booking,
            id=pk
        )

        booking_id = booking.id

        booking.delete()

        return Response(
            {
                "message": "Booking deleted successfully",
                "booking_id": booking_id
            },
            status=status.HTTP_200_OK
        )


# =========================================================
# ADMIN DASHBOARD
# =========================================================

class AdminDashboardView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        if request.user.role != "admin":

            return Response(
                {
                    "detail": "Admin access required"
                },
                status=status.HTTP_403_FORBIDDEN
            )

        total_students = User.objects.filter(
            role="student"
        ).count()

        total_mentors = Mentor.objects.count()

        total_services = Service.objects.filter(
            is_active=True
        ).count()

        total_bookings = Booking.objects.count()

        pending = Booking.objects.filter(
            status="Pending"
        ).count()

        accepted = Booking.objects.filter(
            status="Accepted"
        ).count()

        rejected = Booking.objects.filter(
            status="Rejected"
        ).count()

        completed = Booking.objects.filter(
            status="Completed"
        ).count()

        recent_bookings = Booking.objects.select_related(
            "student",
            "mentor__user",
            "service"
        ).order_by("-created_at")[:10]

        bookings_data = []

        for booking in recent_bookings:

            mentor_name = (
                booking.mentor.user.get_full_name()
                or booking.mentor.user.username
            )

            bookings_data.append({

                "id": booking.id,

                "student": (
                    booking.student.get_full_name()
                    or booking.student.username
                ),

                "student_phone": booking.student.phone,

                "service": (
                    booking.service.name
                    if booking.service
                    else None
                ),

                "mentor": mentor_name,

                "mentor_phone": booking.mentor.user.phone,

                "date": booking.date,

                "time": booking.time,

                "message": booking.message,

                "status": booking.status,

                "created_at": booking.created_at,
            })

        return Response({

            "students": total_students,

            "mentors": total_mentors,

            "services": total_services,

            "bookings": total_bookings,

            "pending_bookings": pending,

            "accepted_bookings": accepted,

            "rejected_bookings": rejected,

            "completed_bookings": completed,

            "recent_bookings": bookings_data,
        })