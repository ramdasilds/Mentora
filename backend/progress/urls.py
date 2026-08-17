from django.urls import path
from .views import MyProgressView


urlpatterns = [
    path("my-progress/", MyProgressView.as_view(), name="my-progress"),
]