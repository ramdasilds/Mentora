from rest_framework import serializers
from .models import Review


class ReviewSerializer(serializers.ModelSerializer):

    student_name = serializers.CharField(
        source="student.get_full_name",
        read_only=True
    )

    class Meta:
        model = Review

        fields = [
            "id",
            "booking",
            "student",
            "student_name",
            "mentor",
            "rating",
            "review",
            "created_at",
        ]

        read_only_fields = (
            "student",
            "mentor",
            "created_at",
        )