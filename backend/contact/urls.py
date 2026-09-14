from django.urls import path
from .views import ContactCreateView,ContactListView,ContactDetailAdminView

urlpatterns = [
    path("create/", ContactCreateView.as_view(), name="contact-create"),
    path("admin/",ContactListView.as_view(), name="contact-admin-list"),
    path("admin/<int:pk>/",ContactDetailAdminView.as_view(), name="contact-admin-detail")
]