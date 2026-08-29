from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated
from .models import Review
from .serializers import ReviewSerializer
from django.db.models import Avg, Count
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.exceptions import ValidationError


# =========================================================
# CREATE REVIEW
# =========================================================

class ReviewCreateView(generics.CreateAPIView):

    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):

        booking = serializer.validated_data["booking"]

        # Student can review only their own booking
        if booking.student != self.request.user:
            raise ValidationError(
                "You cannot review this booking."
            )

        # Only completed bookings can be reviewed
        if booking.status != "Completed":
            raise ValidationError(
                "Review can only be submitted after the session is completed."
            )

        serializer.save(
            student=self.request.user,
            mentor=booking.mentor.user
        )


# =========================================================
# PUBLIC - MENTOR REVIEWS
# =========================================================

class MentorReviewListView(generics.ListAPIView):

    serializer_class = ReviewSerializer

    permission_classes = [AllowAny]

    def get_queryset(self):

        mentor_id = self.kwargs["mentor_id"]

        return Review.objects.filter(
            mentor_id=mentor_id
        ).order_by("-created_at")


# =========================================================
# PUBLIC - MENTOR RATING
# =========================================================

class MentorRatingView(APIView):

    permission_classes = [AllowAny]

    def get(self, request, mentor_id):

        reviews = Review.objects.filter(
            mentor_id=mentor_id
        )

        data = reviews.aggregate(
            average=Avg("rating"),
            total=Count("id")
        )

        return Response({
            "average": round(
                data["average"] or 0,
                1
            ),
            "total": data["total"]
        })