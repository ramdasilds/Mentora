from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, IsAdminUser

from .models import Resource
from .serializers import ResourceSerializer


# ==========================================
# STUDENT / USER - RESOURCE LIST
# ==========================================

class ResourceListView(generics.ListAPIView):

    serializer_class = ResourceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Resource.objects.filter(
            is_active=True
        ).order_by("-created_at")


# ==========================================
# ADMIN - RESOURCE LIST + CREATE
# ==========================================

class AdminResourceListCreateView(
    generics.ListCreateAPIView
):

    serializer_class = ResourceSerializer

    permission_classes = [
        IsAuthenticated,
        IsAdminUser
    ]

    queryset = Resource.objects.all().order_by(
        "-created_at"
    )


# ==========================================
# ADMIN - RESOURCE UPDATE + DELETE
# ==========================================

class AdminResourceDetailView(
    generics.RetrieveUpdateDestroyAPIView
):

    serializer_class = ResourceSerializer

    permission_classes = [
        IsAuthenticated,
        IsAdminUser
    ]

    queryset = Resource.objects.all()