from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin
from django.db import models
from django.utils.translation import gettext_lazy as _
from rest_framework_simplejwt.tokens import RefreshToken

from .manager import UserManager


class User(AbstractBaseUser, PermissionsMixin):
    """
    Custom user model that uses email instead of username for authentication.

    AbstractBaseUser provides core authentication fields such as password
    and last_login. PermissionsMixin provides Django permission-related fields
    such as groups, user_permissions, and is_superuser.
    """

    id = models.BigAutoField(primary_key=True, editable=False)

    email = models.EmailField(
        max_length=255,
        verbose_name=_("Email Address"),
        unique=True,
    )

    first_name = models.CharField(
        max_length=100,
        verbose_name=_("First Name"),
    )

    last_name = models.CharField(
        max_length=100,
        verbose_name=_("Last Name"),
    )

    # Required by Django admin to allow staff users to access the admin panel.
    is_staff = models.BooleanField(default=False)

    # Used to confirm whether the user has verified their email/account.
    is_verified = models.BooleanField(default=False)

    # Controls whether the user account is active or disabled.
    is_active = models.BooleanField(default=True)

    date_joined = models.DateTimeField(auto_now_add=True)

    # Email will be used as the unique login identifier.
    USERNAME_FIELD = "email"

    # Fields required when creating a superuser through createsuperuser command.
    REQUIRED_FIELDS = ["first_name", "last_name"]

    objects = UserManager()

    def __str__(self):
        """Return the user's email as the readable object name."""
        return self.email

    @property
    def full_name(self):
        """Return the user's formatted full name."""
        return f"{self.first_name.strip().title()} {self.last_name.strip().title()}"

    @property
    def get_full_name(self):
        """
        Keep backward compatibility with existing code that may already use
        user.get_full_name as a property.
        """
        return self.full_name

    def tokens(self):
        """
        Generate JWT refresh and access tokens for the user.

        This is commonly used after login or registration when the API needs
        to return authentication tokens to the frontend.
        """
        refresh = RefreshToken.for_user(self)

        return {
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }