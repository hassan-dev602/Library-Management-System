from django.db import models

from books.models import Book
from students.models import Student


class IssueBook(models.Model):
    """
    Stores the record of a book issued to a student.

    Each record connects one book with one student and keeps track of
    when the book was issued and when it should be returned.
    """

    id = models.AutoField(primary_key=True)

    # If a book is deleted, its issue records are also removed.
    book = models.ForeignKey(
        Book,
        on_delete=models.CASCADE,
        related_name="issued_books",
    )

    # If a student is deleted, their issue records are also removed.
    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE,
        related_name="issued_books",
    )

    # Automatically stores the date when the book issue record is created.
    issue_date = models.DateField(auto_now_add=True)

    return_date = models.DateField()

    def __str__(self):
        """Return a readable issue record for Django admin and shell."""
        return f"{self.book.book_name} issued to {self.student.stud_name}"