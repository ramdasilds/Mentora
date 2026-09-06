from rest_framework import generics
from rest_framework.permissions import (
    AllowAny,
    IsAuthenticated,
    IsAdminUser,
)
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from django.db.models import Avg, Count

from .models import Mentor
from .serializers import MentorSerializer
from reviews.models import Review


# ==========================================
# PUBLIC - VERIFIED & AVAILABLE MENTORS
# ==========================================

class MentorListView(generics.ListAPIView):

    queryset = Mentor.objects.filter(
        is_verified=True,
        available=True
    ).order_by("-id")

    serializer_class = MentorSerializer

    permission_classes = [
        AllowAny
    ]


# ==========================================
# PUBLIC - MENTOR DETAIL
# ==========================================

class MentorDetailView(generics.RetrieveAPIView):

    queryset = Mentor.objects.filter(
        is_verified=True
    )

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
            mentor,
            context={
                "request": request
            }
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
# MENTOR - VIEW / EDIT OWN PROFILE
# ==========================================

class MentorProfileUpdateView(
    generics.RetrieveUpdateAPIView
):

    serializer_class = MentorSerializer

    permission_classes = [
        IsAuthenticated
    ]

    parser_classes = [
        MultiPartParser,
        FormParser
    ]

    def get_object(self):

        return Mentor.objects.get(
            user=self.request.user
        )

    def update(
        self,
        request,
        *args,
        **kwargs
    ):

        mentor = self.get_object()

        # ----------------------------------
        # Prevent mentor from changing
        # admin-controlled fields
        # ----------------------------------

        data = request.data.copy()

        data.pop("is_verified", None)
        data.pop("is_founder", None)

        serializer = self.get_serializer(
            mentor,
            data=data,
            partial=True
        )

        serializer.is_valid(
            raise_exception=True
        )

        serializer.save()

        return Response(
            serializer.data
        )


# ==========================================
# MENTOR - AVAILABILITY ON / OFF
# ==========================================

class MentorAvailabilityView(
    generics.UpdateAPIView
):

    serializer_class = MentorSerializer

    permission_classes = [
        IsAuthenticated
    ]

    def get_object(self):

        return Mentor.objects.get(
            user=self.request.user
        )

    def update(
        self,
        request,
        *args,
        **kwargs
    ):

        mentor = self.get_object()

        available = request.data.get(
            "available"
        )

        # ----------------------------------
        # Validate value
        # ----------------------------------

        if isinstance(available, str):

            available = (
                available.lower()
                in ["true", "1", "on", "yes"]
            )

        elif not isinstance(
            available,
            bool
        ):

            return Response(
                {
                    "detail":
                    "available must be true or false."
                },
                status=400
            )

        mentor.available = available

        mentor.save(
            update_fields=[
                "available"
            ]
        )

        serializer = self.get_serializer(
            mentor,
            context={
                "request": request
            }
        )

        return Response(
            {
                "detail":
                (
                    "Mentor is now available."
                    if mentor.available
                    else
                    "Mentor is now not available."
                ),
                "available":
                mentor.available,
                "mentor":
                serializer.data
            }
        )


# ==========================================
# ADMIN - ALL MENTORS
# ==========================================

class AdminMentorsView(
    generics.ListAPIView
):

    queryset = Mentor.objects.all().order_by(
        "-id"
    )

    serializer_class = MentorSerializer

    permission_classes = [
        IsAuthenticated,
        IsAdminUser
    ]


# ==========================================
# ADMIN - VERIFY / ACCEPT MENTOR
# ==========================================

class AdminMentorVerifyView(
    generics.UpdateAPIView
):

    queryset = Mentor.objects.all()

    serializer_class = MentorSerializer

    permission_classes = [
        IsAuthenticated,
        IsAdminUser
    ]

    def update(
        self,
        request,
        *args,
        **kwargs
    ):

        mentor = self.get_object()

        mentor.is_verified = True

        mentor.save(
            update_fields=[
                "is_verified"
            ]
        )

        serializer = self.get_serializer(
            mentor,
            context={
                "request": request
            }
        )

        return Response(
            {
                "detail":
                "Mentor accepted successfully.",
                "is_verified":
                True,
                "mentor":
                serializer.data
            }
        )


# ==========================================
# ADMIN - REJECT / UNVERIFY MENTOR
# ==========================================

class AdminMentorRejectView(
    generics.UpdateAPIView
):

    queryset = Mentor.objects.all()

    serializer_class = MentorSerializer

    permission_classes = [
        IsAuthenticated,
        IsAdminUser
    ]

    def update(
        self,
        request,
        *args,
        **kwargs
    ):

        mentor = self.get_object()

        mentor.is_verified = False

        mentor.save(
            update_fields=[
                "is_verified"
            ]
        )

        serializer = self.get_serializer(
            mentor,
            context={
                "request": request
            }
        )

        return Response(
            {
                "detail":
                "Mentor rejected successfully.",
                "is_verified":
                False,
                "mentor":
                serializer.data
            }
        )


# ==========================================
# ADMIN - DELETE MENTOR
# ==========================================

class AdminMentorDeleteView(
    generics.DestroyAPIView
):

    queryset = Mentor.objects.all()

    serializer_class = MentorSerializer

    permission_classes = [
        IsAuthenticated,
        IsAdminUser
    ]