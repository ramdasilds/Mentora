from django.db import models
from accounts.models import User
from mentors.models import Mentor
from services.models import Service


class Booking(models.Model):

    STATUS = (
        ("Pending", "Pending"),
        ("Accepted", "Accepted"),
        ("Rejected", "Rejected"),
        ("Completed", "Completed"),
    )

    student = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="student_bookings"
    )

    mentor = models.ForeignKey(
        Mentor,
        on_delete=models.CASCADE,
        related_name="mentor_bookings"
    )
    service = models.ForeignKey(
    Service,
    on_delete=models.CASCADE,
    related_name="bookings",
    null = True,
    blank = True,
)

    date = models.DateField()

    time = models.TimeField()

    message = models.TextField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default="Pending"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student.username} → {self.mentor}"