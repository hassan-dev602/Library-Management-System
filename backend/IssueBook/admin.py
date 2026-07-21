from django.contrib import admin

from .models import IssueBook


@admin.register(IssueBook)
class IssueBookAdmin(admin.ModelAdmin):
    """
    Admin configuration for book issue records.

    This helps admin users quickly view, search, and filter which books
    have been issued to which students.
    """

    list_display = (
        "book",
        "student",
        "issue_date",
        "return_date",
    )

    list_filter = (
        "issue_date",
        "return_date",
    )

    # Search related Book and Student fields using Django's double-underscore lookup.
    search_fields = (
        "book__book_name",
        "student__stud_name",
    )

    # Loads related book and student data in the same query for a faster admin list page.
    list_select_related = (
        "book",
        "student",
    )