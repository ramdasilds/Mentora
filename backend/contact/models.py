from django.db import models

class Contact(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    subject = models.CharField(max_length=200)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Announcement(models.Model):

    TYPE_CHOICES = (
        ("news", "News"),
        ("offer", "Offer"),
        ("announcement", "Announcement"),
    )

    title = models.CharField(max_length=200)

    description = models.TextField()

    announcement_type = models.CharField(
        max_length=20,
        choices=TYPE_CHOICES,
        default="news"
    )

    discount = models.CharField(
        max_length=50,
        blank=True,
        null=True
    )

    offer_code = models.CharField(
        max_length=50,
        blank=True,
        null=True
    )

    image = models.ImageField(
        upload_to="announcements/",
        blank=True,
        null=True
    )

    is_active = models.BooleanField(
        default=True
    )

    start_date = models.DateTimeField(
        blank=True,
        null=True
    )

    end_date = models.DateTimeField(
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.title    