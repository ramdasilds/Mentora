from django.urls import path
from .views import ReviewCreateView, MentorReviewListView,MentorRatingView

urlpatterns = [
    path("create/", ReviewCreateView.as_view()),
    path("mentor/<int:mentor_id>/", MentorReviewListView.as_view()),
    path("rating/<int:mentor_id>/", MentorRatingView.as_view()),


]