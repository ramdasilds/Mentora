from django.contrib import admin
from .models import Contact,Announcement

@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "phone",
        "subject",
        "created_at",
    )
    search_fields = (
        "name",
        "email",
        "subject",
    )

@admin.register(Announcement)
class AnnouncementAdmin(admin.ModelAdmin):

    list_display = (
        "title",
        "announcement_type",
        "discount",
        "offer_code",
        "is_active",
        "start_date",
        "end_date",
        "created_at",
    )

    list_filter = (
        "announcement_type",
        "is_active",
    )

    search_fields = (
        "title",
        "description",
        "offer_code",
    )

    ordering = (
        "-created_at",
    )    