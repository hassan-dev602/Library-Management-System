from django.urls import path

from .views import (
    BookListAPIView,
    IssueBookAPIView,
    IssueBookListAPIView,
    StudentListAPIView,
)


urlpatterns = [
    # Provides book options for the issue-book form.
    path(
        "books/",
        BookListAPIView.as_view(),
        name="book-list",
    ),

    # Provides student options for the issue-book form.
    path(
        "students/",
        StudentListAPIView.as_view(),
        name="student-list",
    ),

    # Creates a new issued-book record.
    path(
        "",
        IssueBookAPIView.as_view(),
        name="issue-book",
    ),

    # Returns all issued-book records.
    path(
        "list/",
        IssueBookListAPIView.as_view(),
        name="issued-book-list",
    ),
]