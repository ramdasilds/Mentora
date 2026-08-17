from django.urls import path

from .views import (
    ResourceListView,
    AdminResourceListCreateView,
    AdminResourceDetailView,
)


urlpatterns = [

    # Student / User
    path(
        "",
        ResourceListView.as_view(),
        name="resource-list"
    ),

    # Admin - List + Create
    path(
        "admin/",
        AdminResourceListCreateView.as_view(),
        name="admin-resource-list-create"
    ),

    # Admin - Update + Delete
    path(
        "admin/<int:pk>/",
        AdminResourceDetailView.as_view(),
        name="admin-resource-detail"
    ),
]