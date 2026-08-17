from rest_framework import serializers
from .models import Resource


class ResourceSerializer(serializers.ModelSerializer):

    class Meta:
        model = Resource

        fields = [
            "id",
            "title",
            "description",
            "category",
            "resource_type",
            "link",
            "file",
            "is_active",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]