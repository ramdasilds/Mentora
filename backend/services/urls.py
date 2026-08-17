from django.urls import path

from .views import (
    ServiceListView,
    ServiceDetailView,
    AdminServiceListView,
    AdminServiceDetailView,
)


urlpatterns = [

    # ==========================================
    # PUBLIC SERVICES
    # ==========================================

    path(
        "",
        ServiceListView.as_view(),
        name="service-list"
    ),

    path(
        "<int:pk>/",
        ServiceDetailView.as_view(),
        name="service-detail"
    ),

    # ==========================================
    # ADMIN SERVICES
    # ==========================================

    path(
        "admin/",
        AdminServiceListView.as_view(),
        name="admin-service-list"
    ),

    path(
        "admin/<int:pk>/",
        AdminServiceDetailView.as_view(),
        name="admin-service-detail"
    ),
]