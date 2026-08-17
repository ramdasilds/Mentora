from rest_framework import serializers
from .models import User
from mentors.models import Mentor


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True)

    # Mentor fields
    expertise = serializers.CharField(
        write_only=True,
        required=False
    )

    experience = serializers.IntegerField(
        write_only=True,
        required=False
    )

    college = serializers.CharField(
        write_only=True,
        required=False
    )

    hourly_fee = serializers.DecimalField(
        max_digits=8,
        decimal_places=2,
        write_only=True,
        required=False
    )

    about = serializers.CharField(
        write_only=True,
        required=False
    )

    profile_image = serializers.ImageField(
        write_only=True,
        required=False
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

    def create(self, validated_data):

        # Mentor data alag karo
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

        # Password
        password = validated_data.pop("password")

        # User create
        user = User(**validated_data)

        user.set_password(password)

        user.save()

        # =========================
        # CREATE MENTOR PROFILE
        # =========================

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