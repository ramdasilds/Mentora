from django.db import models
from accounts.models import User
from bookings.models import Booking


class Review(models.Model):

    booking = models.OneToOneField(
        Booking,
        on_delete=models.CASCADE
    )

    student = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    mentor = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="mentor_reviews"
    )

    rating = models.IntegerField()

    review = models.TextField()

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.student} -> {self.mentor}"