from django.urls import path

from .views import (
    MentorListView,
    MentorDetailView,
    AdminMentorsView,
    AdminMentorDeleteView,
)


urlpatterns = [

    # ADMIN
    path(
        "admin/",
        AdminMentorsView.as_view(),
        name="admin-mentors"
    ),

    path(
        "admin/<int:pk>/",
        AdminMentorDeleteView.as_view(),
        name="admin-mentor-delete"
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