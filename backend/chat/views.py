from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Message
from .serializers import MessageSerializer


class MessageListCreateView(generics.ListCreateAPIView):

    serializer_class = MessageSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        print("USER =>", self.request.user)
        print("AUTH =>", self.request.headers.get("Authorization"))

        booking_id = self.kwargs["booking_id"]

        return Message.objects.filter(
            booking_id=booking_id
        ).order_by("created_at")

    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)