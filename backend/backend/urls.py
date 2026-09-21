"""
URL configuration for backend project.
"""
from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse
from django.views.static import serve
from django.urls import re_path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from django.conf import settings
from django.conf.urls.static import static
# ==========================================
# ROOT / HEALTH CHECK
# ==========================================
def home(request):
    return JsonResponse({
        "status": "success",
        "message": "Mentora Backend is Live 🚀"
    })
# ==========================================
# URL PATTERNS
# ==========================================

urlpatterns = [

    # Root
    path("", home, name="home"),

    # Django Admin
    path("admin/", admin.site.urls),

    # Accounts
    path("api/accounts/", include("accounts.urls")),

    # Mentors
    path("api/mentors/", include("mentors.urls")),

    # Bookings
    path("api/bookings/", include("bookings.urls")),

    # Services
    path("api/services/", include("services.urls")),

    # Chat
    path("api/chat/", include("chat.urls")),

    path("api/visitors/", include("visitors.urls")),
    # JWT Authentication
    path(
        "api/token/",
        TokenObtainPairView.as_view(),
        name="token_obtain_pair"
    ),

    path(
        "api/token/refresh/",
        TokenRefreshView.as_view(),
        name="token_refresh"
    ),

    # Payments
    path("api/payments/", include("payments.urls")),

    # Reviews
    path("api/reviews/", include("reviews.urls")),

    # Contact
    path("api/contact/", include("contact.urls")),

    path("api/announcements/", include("contact.announcement_urls")),

    # Progress
    path("api/progress/", include("progress.urls")),

    # Resources
    path("api/resources/", include("resources.urls")),
]
# ==========================================
# MEDIA FILES
# ==========================================
urlpatterns += [
    re_path(
        r"^media/(?P<path>.*)$",
        serve,
        {
            "document_root": settings.MEDIA_ROOT
        },
    ),
]