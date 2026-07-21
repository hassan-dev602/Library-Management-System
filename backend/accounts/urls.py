from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    LoginUserView,
    LogoutApiView,
    PasswordResetConfirm,
    PasswordResetRequestView,
    SetNewPasswordView,
    TestingAuthenticatedReq,
)


urlpatterns = [
    # Authenticates the user and returns access/refresh JWT tokens.
    path("login/", LoginUserView.as_view(), name="login"),

    # Development endpoint used to confirm that JWT authentication is working.
    path("test-auth/", TestingAuthenticatedReq.as_view(), name="test-auth"),

    # Issues a new access token when a valid refresh token is provided.
    path("token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),

    # Logs out the user by blacklisting the refresh token.
    path("logout/", LogoutApiView.as_view(), name="logout"),

    # Sends a password reset link to the user's registered email address.
    path(
        "password-reset/",
        PasswordResetRequestView.as_view(),
        name="password-reset",
    ),

    # Verifies whether the password reset uid and token are valid.
    path(
        "password-reset-confirm/<uidb64>/<token>/",
        PasswordResetConfirm.as_view(),
        name="reset-password-confirm",
    ),

    # Updates the user's password after token verification.
    path(
        "password-reset-complete/",
        SetNewPasswordView.as_view(),
        name="set-new-password",
    ),
]