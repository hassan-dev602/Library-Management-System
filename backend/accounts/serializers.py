from django.conf import settings
from django.contrib.auth import authenticate
from django.contrib.auth.tokens import PasswordResetTokenGenerator
from django.utils.encoding import force_str, smart_bytes
from django.utils.http import urlsafe_base64_decode, urlsafe_base64_encode
from rest_framework import serializers
from rest_framework.exceptions import AuthenticationFailed
from rest_framework_simplejwt.tokens import RefreshToken, TokenError

from .models import User
from .utils import send_normal_email


class LoginSerializer(serializers.ModelSerializer):
    """
    Validates user login credentials and returns JWT tokens.

    This serializer does not create or update a user. It only checks the
    provided email and password, then returns user information and tokens
    if authentication is successful.
    """

    email = serializers.EmailField(max_length=155, min_length=6)
    password = serializers.CharField(max_length=68, write_only=True)

    full_name = serializers.CharField(max_length=255, read_only=True)
    access_token = serializers.CharField(max_length=255, read_only=True)
    refresh_token = serializers.CharField(max_length=255, read_only=True)

    class Meta:
        model = User
        fields = [
            "email",
            "password",
            "full_name",
            "access_token",
            "refresh_token",
        ]

    def validate(self, attrs):
        email = attrs.get("email")
        password = attrs.get("password")
        request = self.context.get("request")

        user = authenticate(request, email=email, password=password)

        if not user:
            raise AuthenticationFailed("Invalid credentials, try again.")

        if not user.is_verified:
            raise AuthenticationFailed("Your email is not verified.")

        tokens = user.tokens()

        return {
            "email": user.email,
            "full_name": user.get_full_name,
            "access_token": tokens.get("access"),
            "refresh_token": tokens.get("refresh"),
        }


class LogoutUserSerializer(serializers.Serializer):
    """
    Blacklists a refresh token during logout.

    This prevents the same refresh token from being used again after
    the user logs out.
    """

    refresh_token = serializers.CharField()

    default_error_messages = {
        "bad_token": "Token is expired or invalid.",
    }

    def validate(self, attrs):
        self.token = attrs.get("refresh_token")
        return attrs

    def save(self, **kwargs):
        try:
            refresh_token = RefreshToken(self.token)
            refresh_token.blacklist()
        except TokenError:
            self.fail("bad_token")


class PasswordResetRequestSerializer(serializers.Serializer):
    """
    Handles password reset email requests.

    For security, the API should not reveal whether an email exists or not.
    If the email exists, a reset link is generated and sent to the user.
    """

    email = serializers.EmailField(max_length=255)

    class Meta:
        fields = ["email"]

    def validate(self, attrs):
        email = attrs.get("email")

        # Use one database query instead of checking exists() and then get().
        user = User.objects.filter(email=email).first()

        if user:
            uidb64 = urlsafe_base64_encode(smart_bytes(user.id))
            token = PasswordResetTokenGenerator().make_token(user)

            # Keep localhost as a fallback, but allow production URL from settings.py.
            frontend_reset_url = getattr(
                settings,
                "FRONTEND_PASSWORD_RESET_URL",
                "http://localhost:5173/reset-password",
            )

            reset_link = f"{frontend_reset_url.rstrip('/')}/{uidb64}/{token}/"

            email_body = (
                f"Hi {user.first_name},\n\n"
                f"Use the link below to reset your password:\n"
                f"{reset_link}"
            )

            email_data = {
                "email_body": email_body,
                "email_subject": "Reset your Password",
                "to_email": user.email,
            }

            send_normal_email(email_data)

        return attrs


class SetNewPasswordSerializer(serializers.Serializer):
    """
    Validates the password reset token and updates the user's password.

    The user id is decoded from uidb64, then the token is checked before
    allowing the password to be changed.
    """

    password = serializers.CharField(max_length=100, min_length=6, write_only=True)
    confirm_password = serializers.CharField(max_length=100, min_length=6, write_only=True)
    uidb64 = serializers.CharField(min_length=1, write_only=True)
    token = serializers.CharField(min_length=3, write_only=True)

    class Meta:
        fields = [
            "password",
            "confirm_password",
            "uidb64",
            "token",
        ]

    def validate(self, attrs):
        password = attrs.get("password")
        confirm_password = attrs.get("confirm_password")
        uidb64 = attrs.get("uidb64")
        token = attrs.get("token")

        if password != confirm_password:
            raise AuthenticationFailed("Passwords do not match", 400)

        try:
            user_id = force_str(urlsafe_base64_decode(uidb64))
            user = User.objects.get(id=user_id)
        except (TypeError, ValueError, OverflowError, User.DoesNotExist):
            raise AuthenticationFailed("Reset link is invalid or has expired", 401)

        if not PasswordResetTokenGenerator().check_token(user, token):
            raise AuthenticationFailed("Reset link is invalid or has expired", 401)

        user.set_password(password)
        user.save(update_fields=["password"])

        return attrs