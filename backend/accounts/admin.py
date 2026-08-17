from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    list_display = (
        "username",
        "email",
        "first_name",
        "last_name",
        "role",
        "college",
        "course",
        "is_active",
    )

    list_filter = (
        "role",
        "is_active",
        "is_staff",
        "college",
        "course",
    )

    search_fields = (
        "username",
        "email",
        "first_name",
        "last_name",
        "college",
        "course",
        "skills",
    )

    ordering = ("-date_joined",)

    fieldsets = UserAdmin.fieldsets + (
        (
            "Student / Mentor Information",
            {
                "fields": (
                    "role",
                    "phone",
                    "college",
                    "course",
                    "skills",
                    "about",
                    "bio",
                    "profile_image",
                )
            },
        ),
    )

    add_fieldsets = UserAdmin.add_fieldsets + (
        (
            "Student / Mentor Information",
            {
                "fields": (
                    "role",
                    "phone",
                    "college",
                    "course",
                    "skills",
                    "about",
                    "bio",
                    "profile_image",
                )
            },
        ),
    )