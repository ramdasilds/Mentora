from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser

from .models import User
from .serializers import (
    RegisterSerializer,
    UserProfileSerializer
)
import random
import logging
from django.db import transaction
from django.core.mail import send_mail
from django.utils import timezone
from datetime import timedelta

# ==========================================
# USER REGISTRATION
# ==========================================

logger = logging.getLogger(__name__)


class RegisterView(generics.CreateAPIView):

    queryset = User.objects.all()

    serializer_class = RegisterSerializer

    parser_classes = [
        MultiPartParser,
        FormParser,
    ]

    def create(self, request, *args, **kwargs):

        serializer = self.get_serializer(
            data=request.data
        )

        # --------------------------------------
        # VALIDATION
        # --------------------------------------

        if not serializer.is_valid():

            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        # --------------------------------------
        # CREATE USER + MENTOR
        # --------------------------------------

        try:

            with transaction.atomic():

                user = serializer.save()

            return Response(
                {
                    "detail": "Registration successful.",
                    "user_id": user.id,
                    "username": user.username,
                    "role": user.role,
                },
                status=status.HTTP_201_CREATED
            )

        # --------------------------------------
        # UNEXPECTED ERROR
        # --------------------------------------

        except Exception as e:

            logger.exception(
                "Registration failed: %s",
                str(e)
            )

            return Response(
                {
                    "detail": "Registration failed.",
                    "error": str(e),
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

# ==========================================
# FORGOT PASSWORD - SEND OTP
# ==========================================

class ForgotPasswordView(APIView):

    def post(self, request):

        email = request.data.get("email")

        if not email:
            return Response(
                {
                    "detail": "Email is required."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            user = User.objects.get(
                email=email
            )
        except User.DoesNotExist:

            return Response(
                {
                    "detail": "No account found with this email."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        # Generate 6 digit OTP
        otp = str(
            random.randint(100000, 999999)
        )

        # Temporary attributes
        user.reset_otp = otp
        user.reset_otp_created = timezone.now()

        user.save(
            update_fields=[
                "reset_otp",
                "reset_otp_created"
            ]
        )

        # Send OTP
        send_mail(
            "Mentora Password Reset OTP",
            f"""
Hello {user.first_name or user.username},

Your Mentora password reset OTP is:

{otp}

This OTP is valid for 10 minutes.

If you did not request a password reset,
please ignore this email.

Regards,
Mentora Team
""",
            None,
            [user.email],
            fail_silently=False,
        )

        return Response(
            {
                "detail": "OTP sent successfully."
            },
            status=status.HTTP_200_OK
        )


# ==========================================
# VERIFY OTP
# ==========================================

class VerifyOTPView(APIView):

    def post(self, request):

        email = request.data.get("email")
        otp = request.data.get("otp")

        if not email or not otp:

            return Response(
                {
                    "detail": "Email and OTP are required."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            user = User.objects.get(
                email=email
            )
        except User.DoesNotExist:

            return Response(
                {
                    "detail": "User not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        if not user.reset_otp:

            return Response(
                {
                    "detail": "OTP not found. Please request a new OTP."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # OTP expiry - 10 minutes
        if (
            timezone.now() -
            user.reset_otp_created
        ) > timedelta(minutes=10):

            return Response(
                {
                    "detail": "OTP has expired."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if str(user.reset_otp) != str(otp):

            return Response(
                {
                    "detail": "Invalid OTP."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        return Response(
            {
                "detail": "OTP verified successfully."
            },
            status=status.HTTP_200_OK
        )


# ==========================================
# RESET PASSWORD
# ==========================================

class ResetPasswordView(APIView):

    def post(self, request):

        email = request.data.get("email")
        otp = request.data.get("otp")
        password = request.data.get("password")

        if not email or not otp or not password:

            return Response(
                {
                    "detail":
                    "Email, OTP and password are required."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if len(password) < 8:

            return Response(
                {
                    "detail":
                    "Password must be at least 8 characters."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            user = User.objects.get(
                email=email
            )
        except User.DoesNotExist:

            return Response(
                {
                    "detail": "User not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        # Check OTP
        if not user.reset_otp:

            return Response(
                {
                    "detail": "Please request a new OTP."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Check expiry
        if (
            timezone.now() -
            user.reset_otp_created
        ) > timedelta(minutes=10):

            return Response(
                {
                    "detail": "OTP has expired."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Check OTP
        if str(user.reset_otp) != str(otp):

            return Response(
                {
                    "detail": "Invalid OTP."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Set new password
        user.set_password(password)

        # Clear OTP
        user.reset_otp = None
        user.reset_otp_created = None

        user.save(
            update_fields=[
                "password",
                "reset_otp",
                "reset_otp_created"
            ]
        )

        return Response(
            {
                "detail":
                "Password reset successfully."
            },
            status=status.HTTP_200_OK
        )    
# ==========================================
# CURRENT USER PROFILE
# ==========================================

class ProfileView(APIView):

    permission_classes = [
        IsAuthenticated
    ]

    def get(self, request):

        serializer = UserProfileSerializer(
            request.user
        )

        return Response(
            serializer.data
        )

    def put(self, request):

        serializer = UserProfileSerializer(
            request.user,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                serializer.data
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def patch(self, request):

        serializer = UserProfileSerializer(
            request.user,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                serializer.data
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# ==========================================
# ADMIN - ALL STUDENTS
# ==========================================

class AdminStudentsView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsAdminUser
    ]

    # --------------------------------------
    # GET ALL STUDENTS
    # --------------------------------------

    def get(self, request):

        students = User.objects.filter(
            role="student"
        ).order_by("-id")

        serializer = UserProfileSerializer(
            students,
            many=True
        )

        return Response(
            serializer.data
        )

    # --------------------------------------
    # DELETE STUDENT
    # --------------------------------------

    def delete(self, request, student_id):

        try:

            student = User.objects.get(
                id=student_id,
                role="student"
            )

        except User.DoesNotExist:

            return Response(
                {
                    "detail": "Student not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        student.delete()

        return Response(
            {
                "detail": "Student deleted successfully."
            },
            status=status.HTTP_200_OK
        )