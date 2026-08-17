from rest_framework import serializers
from .models import Service
from mentors.models import Mentor


class ServiceSerializer(serializers.ModelSerializer):

    mentors = serializers.PrimaryKeyRelatedField(
        many=True,
        queryset=Mentor.objects.all(),
        required=False
    )

    class Meta:
        model = Service
        fields = [
            "id",
            "name",
            "category",
            "description",
            "price",
            "duration",
            "is_active",
            "mentors",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]