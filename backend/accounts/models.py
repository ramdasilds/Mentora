from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):

    ROLE_CHOICES = (
        ("student", "Student"),
        ("mentor", "Mentor"),
        ("admin", "Admin"),
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default="student"
    )

    phone = models.CharField(
        max_length=15,
        blank=True,
        null=True
    )

    college = models.CharField(
    max_length=200,
    blank=True
    )

    course = models.CharField(
    max_length=100,
    blank=True
    )

    skills = models.TextField(
    blank=True
    )

    about = models.TextField(
    blank=True
    )

    profile_image = models.ImageField(
    upload_to="profiles/",
    blank=True,
    null=True
    )

    bio = models.TextField(
        blank=True,
        null=True
    )
    reset_otp = models.CharField(
        max_length=6,
        blank=True,
        null=True
    )

    reset_otp_created = models.DateTimeField(
        blank=True,
        null=True
    )

    def __str__(self):
        return self.username