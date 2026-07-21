from django.contrib.auth.models import BaseUserManager
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.utils.translation import gettext_lazy as _


class UserManager(BaseUserManager):
    """
    Custom manager for the User model.

    This manager supports email-based authentication instead of Django's
    default username-based authentication.
    """

    def email_validator(self, email):
        """
        Validate the email format before creating a user.

        Django's validate_email checks whether the email address has a valid
        structure. A ValueError is raised so user creation fails clearly.
        """
        try:
            validate_email(email)
        except ValidationError:
            raise ValueError(_("Please enter a valid email address"))

    def create_user(self, email, first_name, last_name, password, **extra_fields):
        """
        Create and return a regular user.

        Email, first name, and last name are required because the custom User
        model uses email as the main login identifier.
        """
        if not email:
            raise ValueError(_("Base User Account: An email address is required"))

        email = self.normalize_email(email)
        self.email_validator(email)

        if not first_name:
            raise ValueError(_("First name is required"))

        if not last_name:
            raise ValueError(_("Last name is required"))

        user = self.model(
            email=email,
            first_name=first_name.strip(),
            last_name=last_name.strip(),
            **extra_fields,
        )

        # set_password hashes the password before saving it to the database.
        user.set_password(password)
        user.save(using=self._db)

        return user

    def create_superuser(self, email, first_name, last_name, password, **extra_fields):
        """
        Create and return a superuser/admin account.

        Superusers must have staff and superuser permissions so they can access
        the Django admin panel and manage the application.
        """
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_verified", True)

        if extra_fields.get("is_staff") is not True:
            raise ValueError(_("is_staff must be True for admin user"))

        if extra_fields.get("is_superuser") is not True:
            raise ValueError(_("is_superuser must be True for admin user"))

        return self.create_user(
            email=email,
            first_name=first_name,
            last_name=last_name,
            password=password,
            **extra_fields,
        )