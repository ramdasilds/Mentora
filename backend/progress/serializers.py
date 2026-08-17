from rest_framework import serializers
from .models import StudentProgress


class StudentProgressSerializer(serializers.ModelSerializer):

    class Meta:
        model = StudentProgress
        fields = [
            "id",
            "student",
            "total_sessions",
            "completed_sessions",
            "cancelled_sessions",
            "learning_progress",
            "updated_at",
        ]

        read_only_fields = [
            "student",
        ]