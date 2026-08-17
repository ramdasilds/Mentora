from django.urls import path
from .views import MessageListCreateView

urlpatterns = [

    path(
        "<int:booking_id>/",
        MessageListCreateView.as_view(),
        name="chat"
    ),

]