from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser

from .models import Service
from .serializers import ServiceSerializer


# ==========================================
# PUBLIC - ACTIVE SERVICES
# ==========================================

class ServiceListView(generics.ListAPIView):

    queryset = Service.objects.filter(
        is_active=True
    ).order_by("-created_at")

    serializer_class = ServiceSerializer

    permission_classes = [
        AllowAny
    ]


# ==========================================
# PUBLIC - SERVICE DETAIL
# ==========================================

class ServiceDetailView(generics.RetrieveAPIView):

    queryset = Service.objects.filter(
        is_active=True
    )

    serializer_class = ServiceSerializer

    permission_classes = [
        AllowAny
    ]


# ==========================================
# ADMIN - ALL SERVICES
# ==========================================

class AdminServiceListView(generics.ListCreateAPIView):

    queryset = Service.objects.all().order_by("-created_at")

    serializer_class = ServiceSerializer

    permission_classes = [
        IsAuthenticated,
        IsAdminUser
    ]


# ==========================================
# ADMIN - EDIT / DELETE SERVICE
# ==========================================

class AdminServiceDetailView(
    generics.RetrieveUpdateDestroyAPIView
):

    queryset = Service.objects.all()

    serializer_class = ServiceSerializer

    permission_classes = [
        IsAuthenticated,
        IsAdminUser
    ]