from django.contrib import admin

from .models import Book


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    """
    Admin configuration for managing books.

    This makes it easier for admin users to search, filter, and quickly
    check whether a book image has been uploaded.
    """

    list_display = (
        "id",
        "book_name",
        "author",
        "isbn",
        "image_preview",
    )

    search_fields = (
        "book_name",
        "author",
        "isbn",
    )

    list_filter = ("author",)

    def image_preview(self, obj):
        """
        Show a simple image upload status in the admin list view.

        This avoids rendering actual image thumbnails in the list page,
        keeping the admin table clean and lightweight.
        """
        if obj.image:
            return "Uploaded"

        return "No Image"

    image_preview.short_description = "Book Image"