from rest_framework import serializers
from .models import Mentor


class MentorSerializer(serializers.ModelSerializer):

    user = serializers.IntegerField(
        source="user.id",
        read_only=True
    )

    name = serializers.CharField(
        source="user.get_full_name",
        read_only=True
    )

    email = serializers.EmailField(
        source="user.email",
        read_only=True
    )

    class Meta:
        model = Mentor

        fields = [
            "id",
            "user",
            "name",
            "email",
            "expertise",
            "experience",
            "college",
            "hourly_fee",
            "about",
            "available",
            "profile_image",
        ]