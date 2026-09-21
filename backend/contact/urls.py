from django.urls import path
from .views import (ContactCreateView,
    ContactListView,ContactDetailAdminView,
    AnnouncementPublicListView,
    AnnouncementAdminListCreateView,
    AnnouncementAdminDetailView,
)
urlpatterns = [
    path("create/", ContactCreateView.as_view(), name="contact-create"),
    path("admin/",ContactListView.as_view(), name="contact-admin-list"),
    path("admin/<int:pk>/",ContactDetailAdminView.as_view(), name="contact-admin-detail"),
    path("announcements/",AnnouncementPublicListView.as_view(), name="annoucement-public-list"),
    path("announcements/admin/", AnnouncementAdminListCreateView.as_view(), name="annoucement-admin-list-create"),
    path("announcements/admin/<int:pk>/", AnnouncementAdminDetailView.as_view(), name="annoucement-admin-detail"),

]
