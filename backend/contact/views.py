from rest_framework import generics
from rest_framework.permissions import IsAdminUser,AllowAny
from .models import Contact, Announcement
from .serializers import ContactSerializer,AnnouncementSerializer
class ContactCreateView(generics.CreateAPIView):
    queryset = Contact.objects.all()
    serializer_class = ContactSerializer

class ContactListView(generics.ListAPIView):
    queryset = Contact.objects.all().order_by("-created_at")
    serializer_class = ContactSerializer
    permission_classes = [IsAdminUser]    

class ContactDetailAdminView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Contact.objects.all()
    serializer_class = ContactSerializer
    permission_classes = [IsAdminUser]

class AnnouncementPublicListView(generics.ListAPIView):

    serializer_class = AnnouncementSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):

        return Announcement.objects.filter(
            is_active=True
        ).order_by("-created_at")


class AnnouncementAdminListCreateView(generics.ListCreateAPIView):

    queryset = Announcement.objects.all().order_by("-created_at")
    serializer_class = AnnouncementSerializer

    permission_classes = [IsAdminUser]


class AnnouncementAdminDetailView(
    generics.RetrieveUpdateDestroyAPIView
):

    queryset = Announcement.objects.all()
    serializer_class = AnnouncementSerializer

    permission_classes = [IsAdminUser]
