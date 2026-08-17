from django.db import models
from accounts.models import User


class Mentor(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE
    )

    expertise = models.CharField(max_length=200)

    experience = models.PositiveIntegerField()

    college = models.CharField(max_length=200)

    hourly_fee = models.DecimalField(
        max_digits=8,
        decimal_places=2
    )

    about = models.TextField()

    profile_image = models.ImageField(
        upload_to="mentors/",
        blank=True,
        null=True
    )

    available = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.user.get_full_name() or self.user.username