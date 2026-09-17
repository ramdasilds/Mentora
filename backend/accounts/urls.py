from django.urls import path

from .views import (
    RegisterView,
    ProfileView,
    AdminStudentsView,
    ForgotPasswordView,
    VerifyOTPView,
    ResetPasswordView,
)


urlpatterns = [

    # ==========================================
    # REGISTRATION
    # ==========================================

    path(
        "register/",
        RegisterView.as_view(),
        name="register"
    ),

    # ==========================================
    # CURRENT USER PROFILE
    # ==========================================

    path(
        "profile/",
        ProfileView.as_view(),
        name="profile"
    ),

        # ==========================================
    # UPDATE CURRENT USER PROFILE
    # ==========================================

    path(
        "profile/update/",
        ProfileView.as_view(),
        name="profile-update"
    ),

    # ==========================================
    # ADMIN - ALL STUDENTS
    # ==========================================

    path(
        "admin/students/",
        AdminStudentsView.as_view(),
        name="admin-students"
    ),

    path(
        "admin/students/<int:student_id>/",
        AdminStudentsView.as_view(),
        name="admin-student-delete"
    ),

    # ==========================================
    # FORGOT PASSWORD
    # ==========================================

    path(
        "forgot-password/",
        ForgotPasswordView.as_view(),
        name="forgot-password"
    ),

    # ==========================================
    # VERIFY OTP
    # ==========================================

    path(
        "verify-otp/",
        VerifyOTPView.as_view(),
        name="verify-otp"
    ),

    # ==========================================
    # RESET PASSWORD
    # ==========================================

    path(
        "reset-password/",
        ResetPasswordView.as_view(),
        name="reset-password"
    ),

]