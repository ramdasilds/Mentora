from rest_framework import serializers
from .models import User
from mentors.models import Mentor


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True)

    # =====================================================
    # MENTOR FIELDS
    # =====================================================

    expertise = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True
    )

    experience = serializers.IntegerField(
        write_only=True,
        required=False,
        min_value=0
    )

    college = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True
    )

    hourly_fee = serializers.DecimalField(
        max_digits=8,
        decimal_places=2,
        write_only=True,
        required=False,
        min_value=0
    )

    about = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True
    )

    profile_image = serializers.ImageField(
        write_only=True,
        required=False,
        allow_null=True
    )

    class Meta:
        model = User

        fields = [
            "first_name",
            "last_name",
            "username",
            "email",
            "phone",
            "password",
            "role",

            # Mentor fields
            "expertise",
            "experience",
            "college",
            "hourly_fee",
            "about",
            "profile_image",
        ]

    # =====================================================
    # WORD LIMIT VALIDATION
    # =====================================================

    def validate_expertise(self, value):

        words = value.strip().split()

        if len(words) > 5:
            raise serializers.ValidationError(
                "Expertise can contain maximum 20 words."
            )

        return value.strip()

    def validate_about(self, value):

        words = value.strip().split()

        if len(words) > 10:
            raise serializers.ValidationError(
                "About can contain maximum 100 words."
            )

        return value.strip()

    # =====================================================
    # CREATE USER + MENTOR
    # =====================================================

    def create(self, validated_data):

        # -------------------------------------------------
        # Mentor data
        # -------------------------------------------------

        expertise = validated_data.pop(
            "expertise",
            ""
        )

        experience = validated_data.pop(
            "experience",
            0
        )

        college = validated_data.pop(
            "college",
            ""
        )

        hourly_fee = validated_data.pop(
            "hourly_fee",
            0
        )

        about = validated_data.pop(
            "about",
            ""
        )

        profile_image = validated_data.pop(
            "profile_image",
            None
        )

        # -------------------------------------------------
        # Password
        # -------------------------------------------------

        password = validated_data.pop("password")

        # -------------------------------------------------
        # Create User
        # -------------------------------------------------

        user = User(**validated_data)

        user.set_password(password)

        user.save()

        # -------------------------------------------------
        # Create Mentor Profile
        # -------------------------------------------------

        if user.role == "mentor":

            Mentor.objects.create(
                user=user,
                expertise=expertise,
                experience=experience,
                college=college,
                hourly_fee=hourly_fee,
                about=about,
                profile_image=profile_image,
            )

        return user


# =========================================================
# USER PROFILE
# =========================================================

class UserProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            "id",
            "first_name",
            "last_name",
            "username",
            "email",
            "phone",
            "role",
            "college",
            "course",
            "skills",
            "about",
            "profile_image",
        ]