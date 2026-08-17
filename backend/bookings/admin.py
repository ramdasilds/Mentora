from django.contrib import admin
from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):

    list_display = (
        "student",
        "service",
        "mentor",
        "date",
        "time",
        "status",
        "created_at",
    )

    list_filter = (
        "status",
        "date",
        "service",
        "mentor",
    )

    search_fields = (
        "student__username",
        "student__email",
        "mentor__user__username",
        "mentor__user__email",
        "service__name",
    )

    list_editable = (
        "status",
    )

    ordering = (
        "-created_at",
    )