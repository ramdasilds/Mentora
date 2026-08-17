from django.db import models
from accounts.models import User


class StudentProgress(models.Model):

    student = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="progress"
    )

    total_sessions = models.PositiveIntegerField(default=0)

    completed_sessions = models.PositiveIntegerField(default=0)

    cancelled_sessions = models.PositiveIntegerField(default=0)

    learning_progress = models.PositiveIntegerField(default=0)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.student.username} Progress"