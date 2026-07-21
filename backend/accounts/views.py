from django.contrib.auth.tokens import PasswordResetTokenGenerator
from django.utils.encoding import DjangoUnicodeDecodeError, smart_str
from django.utils.http import urlsafe_base64_decode
from rest_framework import status
from rest_framework.generics import GenericAPIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from .models import User
from .serializers import (
    LoginSerializer,
    LogoutUserSerializer,
    PasswordResetRequestSerializer,
    SetNewPasswordSerializer,
)


class LoginUserView(GenericAPIView):
    """
    Handles user login.

    The serializer validates the user's email and password, checks account
    verification, and returns access/refresh JWT tokens.
    """

    serializer_class = LoginSerializer
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = self.serializer_class(
            data=request.data,
            context={"request": request},
        )
        serializer.is_valid(raise_exception=True)

        return Response(serializer.data, status=status.HTTP_200_OK)


class TestingAuthenticatedReq(GenericAPIView):
    """
    Simple protected endpoint for testing JWT authentication.

    This is useful during development to confirm that authenticated requests
    are working correctly.
    """

    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(
            {"msg": "its works"},
            status=status.HTTP_200_OK,
        )


class LogoutApiView(GenericAPIView):
    """
    Logs out an authenticated user by blacklisting the refresh token.

    The access token may remain valid until it expires, but the refresh token
    cannot be used again after logout.
    """

    serializer_class = LogoutUserSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(status=status.HTTP_204_NO_CONTENT)


class PasswordResetRequestView(GenericAPIView):
    """
    Sends a password reset link to the user's email.

    The response remains the same whether the email exists or not. This avoids
    exposing registered email addresses through the API.
    """

    serializer_class = PasswordResetRequestSerializer
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = self.serializer_class(
            data=request.data,
            context={"request": request},
        )
        serializer.is_valid(raise_exception=True)

        return Response(
            {"message": "We have sent you a link to reset your password"},
            status=status.HTTP_200_OK,
        )


class PasswordResetConfirm(GenericAPIView):
    """
    Verifies whether a password reset uid and token are valid.

    This endpoint is usually called by the frontend before showing the
    reset password form.
    """

    permission_classes = [AllowAny]

    def get(self, request, uidb64, token):
        try:
            user_id = smart_str(urlsafe_base64_decode(uidb64))
            user = User.objects.get(id=user_id)

            is_token_valid = PasswordResetTokenGenerator().check_token(user, token)

            if not is_token_valid:
                return Response(
                    {"message": "Token is invalid or has expired"},
                    status=status.HTTP_401_UNAUTHORIZED,
                )

            return Response(
                {
                    "success": True,
                    "message": "Credentials are valid",
                    "uidb64": uidb64,
                    "token": token,
                },
                status=status.HTTP_200_OK,
            )

        except (DjangoUnicodeDecodeError, User.DoesNotExist, ValueError, TypeError):
            return Response(
                {"message": "Token is invalid or has expired"},
                status=status.HTTP_401_UNAUTHORIZED,
            )


class SetNewPasswordView(GenericAPIView):
    """
    Sets a new password after the reset token has been validated.

    The serializer handles uid/token validation and password update.
    """

    serializer_class = SetNewPasswordSerializer
    permission_classes = [AllowAny]

    def patch(self, request):
        serializer = self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)

        return Response(
            {
                "success": True,
                "message": "password reset is successful",
            },
            status=status.HTTP_200_OK,
        )