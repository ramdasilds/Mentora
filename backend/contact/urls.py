from django.urls import path
from .views import ContactCreateView,ContactListView

urlpatterns = [
    path("create/", ContactCreateView.as_view(), name="contact-create"),
    path("admin/",ContactListView.as_view(), name="contact-admin-list")
]