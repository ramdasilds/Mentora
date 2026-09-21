from django.urls import path
from .views import (
    AnnouncementPublicListView,
    AnnouncementAdminListCreateView,
    AnnouncementAdminDetailView,
)
urlpatterns = [
    # Public - Home Page
    path(
        "",
        AnnouncementPublicListView.as_view(),
        name="announcement-public-list"
    ),
    # Admin - List + Add
    path(
        "admin/",
        AnnouncementAdminListCreateView.as_view(),
        name="announcement-admin-list-create"
    ),
    # Admin - View + Edit + Delete
    path(
        "admin/<int:pk>/",
        AnnouncementAdminDetailView.as_view(),
        name="announcement-admin-detail"
    ),
]