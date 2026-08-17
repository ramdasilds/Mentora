from django.db import models


class Resource(models.Model):

    CATEGORY_CHOICES = (
        ("Programming", "Programming"),
        ("Web Development", "Web Development"),
        ("Database", "Database"),
        ("Tools", "Tools"),
        ("Interview", "Interview"),
        ("Career", "Career"),
        ("Other", "Other"),
    )

    RESOURCE_TYPE_CHOICES = (
        ("Notes", "Notes"),
        ("Documentation", "Documentation"),
        ("Guide", "Guide"),
        ("Tutorial", "Tutorial"),
        ("Learning", "Learning"),
        ("Video", "Video"),
        ("PDF", "PDF"),
        ("Other", "Other"),
    )

    title = models.CharField(
        max_length=200
    )

    description = models.TextField(
        blank=True
    )

    category = models.CharField(
        max_length=100,
        choices=CATEGORY_CHOICES,
        default="Programming"
    )

    resource_type = models.CharField(
        max_length=100,
        choices=RESOURCE_TYPE_CHOICES,
        default="Notes"
    )

    link = models.URLField(
        blank=True,
        null=True
    )

    file = models.FileField(
        upload_to="resources/",
        blank=True,
        null=True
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
        return self.title