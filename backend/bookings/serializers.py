from rest_framework import serializers
from .models import Booking


class BookingSerializer(serializers.ModelSerializer):

    mentor_name = serializers.CharField(
        source="mentor.user.get_full_name",
        read_only=True
    )

    mentor_phone = serializers.CharField(
        source="mentor.user.phone",
        read_only=True
    )

    student_name = serializers.CharField(
        source="student.get_full_name",
        read_only=True
    )

    student_phone = serializers.CharField(
        source="student.phone",
        read_only=True
    )

    service_name = serializers.CharField(
        source="service.name",
        read_only=True
    )

    class Meta:
        model = Booking

        fields = [
            "id",

            "student",
            "student_name",
            "student_phone",

            "mentor",
            "mentor_name",
            "mentor_phone",

            "service",
            "service_name",

            "date",
            "time",
            "message",
            "status",
            "created_at",
        ]

        read_only_fields = [
            "student",
            "student_name",
            "student_phone",
            "mentor_name",
            "mentor_phone",
            "service_name",
            "status",
            "created_at",
        ]