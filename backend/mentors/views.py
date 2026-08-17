from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from django.db.models import Avg, Count

from .models import Mentor
from .serializers import MentorSerializer
from reviews.models import Review


# ==========================================
# PUBLIC - MENTOR LIST
# ==========================================

class MentorListView(generics.ListAPIView):

    queryset = Mentor.objects.filter(
        available=True
    )

    serializer_class = MentorSerializer

    permission_classes = [
        AllowAny
    ]


# ==========================================
# PUBLIC - MENTOR DETAIL
# ==========================================

class MentorDetailView(generics.RetrieveAPIView):

    queryset = Mentor.objects.all()

    serializer_class = MentorSerializer

    permission_classes = [
        AllowAny
    ]

    def retrieve(
        self,
        request,
        *args,
        **kwargs
    ):

        mentor = self.get_object()

        rating = Review.objects.filter(
            mentor=mentor.user
        ).aggregate(
            average=Avg("rating"),
            total=Count("id")
        )

        data = MentorSerializer(
            mentor
        ).data

        data["average_rating"] = round(
            rating["average"] or 0,
            1
        )

        data["total_reviews"] = (
            rating["total"]
        )

        return Response(data)


# ==========================================
# ADMIN - ALL MENTORS
# ==========================================

class AdminMentorsView(generics.ListAPIView):

    queryset = Mentor.objects.all().order_by("-id")

    serializer_class = MentorSerializer

    permission_classes = [
        IsAuthenticated,
        IsAdminUser
    ]


# ==========================================
# ADMIN - DELETE MENTOR
# ==========================================

class AdminMentorDeleteView(generics.DestroyAPIView):

    queryset = Mentor.objects.all()

    serializer_class = MentorSerializer

    permission_classes = [
        IsAuthenticated,
        IsAdminUser
    ]