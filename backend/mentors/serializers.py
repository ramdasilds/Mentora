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
    phone = serializers.CharField(
    source="user.phone",
    read_only=True
)

    profile_image = serializers.SerializerMethodField()

    class Meta:
        model = Mentor

        fields = [
            "id",
            "user",
            "name",
            "email",
            "phone",
            "expertise",
            "experience",
            "college",
            "hourly_fee",
            "about",
            "available",
            "profile_image",

            # Admin controlled fields
            "is_verified",
            "is_founder",
        ]

        # Mentor/user cannot change these directly
        read_only_fields = [
            "id",
            "user",
            "name",
            "email",
            "phone",
            "is_verified",
            "is_founder",
        ]

    def get_profile_image(self, obj):
        """
        Return complete production URL for mentor profile image.
        """

        if not obj.profile_image:
            return None

        request = self.context.get("request")

        if request:
            return request.build_absolute_uri(
                obj.profile_image.url
            )

        return obj.profile_image.url