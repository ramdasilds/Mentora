from django.urls import path

from .views import (
    BookingCreateView,
    BookingListView,
    MentorBookingListView,
    RejectBookingView,
    AcceptBookingView,
    StudentBookingListView,
    MentorDashboardView,
    CompleteBookingView,
    AdminDashboardView,
    AdminBookingListView,
    AdminBookingDeleteView,
)


urlpatterns = [

    # =====================================
    # STUDENT
    # =====================================

    path(
        "create/",
        BookingCreateView.as_view(),
        name="booking-create"
    ),

    path(
        "my/",
        BookingListView.as_view(),
        name="my-bookings"
    ),

    path(
        "student/",
        StudentBookingListView.as_view(),
        name="student-bookings"
    ),


    # =====================================
    # MENTOR
    # =====================================

    path(
        "mentor/dashboard/",
        MentorDashboardView.as_view(),
        name="mentor-dashboard"
    ),

    path(
        "mentor/",
        MentorBookingListView.as_view(),
        name="mentor-bookings"
    ),

    path(
        "<int:pk>/accept/",
        AcceptBookingView.as_view(),
        name="booking-accept"
    ),

    path(
        "<int:pk>/reject/",
        RejectBookingView.as_view(),
        name="booking-reject"
    ),

    path(
        "<int:pk>/complete/",
        CompleteBookingView.as_view(),
        name="booking-complete"
    ),


    # =====================================
    # ADMIN
    # =====================================

    path(
        "admin/dashboard/",
        AdminDashboardView.as_view(),
        name="admin-dashboard"
    ),

    # Admin - All Bookings
    path(
        "admin/",
        AdminBookingListView.as_view(),
        name="admin-bookings"
    ),

    # Admin - Delete Booking
    path(
        "admin/<int:pk>/",
        AdminBookingDeleteView.as_view(),
        name="admin-booking-delete"
    ),
]