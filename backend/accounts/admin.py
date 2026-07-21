from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.utils.translation import gettext_lazy as _

from .models import User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    """
    Admin configuration for the custom User model.

    This setup allows Django admin to manage users that authenticate
    with email instead of the default username field.
    """

    model = User

    # Columns shown on the main users list page.
    list_display = (
        "email",
        "first_name",
        "last_name",
        "is_staff",
        "is_superuser",
        "is_verified",
        "is_active",
    )

    # Sidebar filters for quickly finding users by account status or permissions.
    list_filter = (
        "is_staff",
        "is_superuser",
        "is_verified",
        "is_active",
    )

    search_fields = (
        "email",
        "first_name",
        "last_name",
    )

    ordering = ("email",)

    # These fields are managed automatically and should not be edited manually.
    readonly_fields = (
        "date_joined",
        "last_login",
    )

    # Field layout for editing an existing user in the admin panel.
    fieldsets = (
        (None, {"fields": ("email", "password")}),
        (
            _("Personal Info"),
            {"fields": ("first_name", "last_name")},
        ),
        (
            _("Permissions"),
            {
                "fields": (
                    "is_staff",
                    "is_superuser",
                    "is_verified",
                    "is_active",
                    "groups",
                    "user_permissions",
                )
            },
        ),
        (
            _("Important Dates"),
            {"fields": ("last_login", "date_joined")},
        ),
    )

    # Field layout for creating a new user from the admin panel.
    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": (
                    "email",
                    "first_name",
                    "last_name",
                    "password1",
                    "password2",
                    "is_staff",
                    "is_superuser",
                    "is_verified",
                    "is_active",
                ),
            },
        ),
    )