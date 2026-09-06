from django.urls import path

from .views import (
    MentorListView,
    MentorDetailView,
    AdminMentorsView,
    AdminMentorDeleteView,
    MentorProfileUpdateView,
    MentorAvailabilityView,
    AdminMentorVerifyView,
    AdminMentorRejectView,
)


urlpatterns = [

    # ADMIN
    path(
        "admin/",
        AdminMentorsView.as_view(),
        name="admin-mentors"
    ),

    path(
        "admin/<int:pk>/verify/",
        AdminMentorVerifyView.as_view(),
        name="admin-mentor-verify"
    ),

    path(
        "admin/<int:pk>/reject/",
        AdminMentorRejectView.as_view(),
        name="admin-mentor-reject"
    ),

    # EXISTING - DELETE
    path(
        "admin/<int:pk>/",
        AdminMentorDeleteView.as_view(),
        name="admin-mentor-delete"
    ),

    # MENTOR
    path(
        "profile/",
        MentorProfileUpdateView.as_view(),
        name="mentor-profile"
    ),

    path(
        "availability/",
        MentorAvailabilityView.as_view(),
        name="mentor-availability"
    ),
    # PUBLIC

    path(
        "",
        MentorListView.as_view(),
        name="mentor-list"
    ),

    path(
        "<int:pk>/",
        MentorDetailView.as_view(),
        name="mentor-detail"
    ),
]