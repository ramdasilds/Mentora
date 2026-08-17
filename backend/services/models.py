from django.db import models
from mentors.models import Mentor


class Service(models.Model):

    CATEGORY_CHOICES = (
        ("academic", "Academic"),
        ("career", "Career"),
        ("technical", "Technical"),
        ("personal", "Personal"),
    )

    name = models.CharField(
        max_length=200
    )

    mentors = models.ManyToManyField(
        Mentor,
        blank=True,
        related_name="services"
    )

    category = models.CharField(
        max_length=20,
        choices=CATEGORY_CHOICES,
        default="academic"
    )

    description = models.TextField()

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    duration = models.PositiveIntegerField(
        help_text="Duration in minutes"
    )

    is_active = models.BooleanField(
        default=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return self.name