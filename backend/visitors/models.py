from django.db import models
class Visitor(models.Model):
    ip_address = models.GenericIPAddressField(
        unique=True
    )

    first_visit = models.DateTimeField(
        auto_now_add=True
    )

    last_visit = models.DateTimeField(
        auto_now=True
    )

    visit_count = models.PositiveIntegerField(
        default=1
    )

    class Meta:
        ordering = ["-last_visit"]

    def __str__(self):
        return self.ip_address