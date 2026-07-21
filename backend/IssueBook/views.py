from rest_framework import generics

from books.models import Book
from students.models import Student

from .models import IssueBook
from .serializers import BookSerializer, IssueBookSerializer, StudentSerializer


class BookListAPIView(generics.ListAPIView):
    """
    Returns all books.

    This endpoint can be used by the frontend to populate a book dropdown
    when issuing a book to a student.
    """

    queryset = Book.objects.all()
    serializer_class = BookSerializer


class StudentListAPIView(generics.ListAPIView):
    """
    Returns all students.

    This endpoint can be used by the frontend to populate a student dropdown
    when creating an issued-book record.
    """

    queryset = Student.objects.all()
    serializer_class = StudentSerializer


class IssueBookAPIView(generics.CreateAPIView):
    """
    Creates a new issued-book record.

    The request should include the selected book, selected student,
    and return date. The issue date is handled automatically by the model.
    """

    queryset = IssueBook.objects.all()
    serializer_class = IssueBookSerializer


class IssueBookListAPIView(generics.ListAPIView):
    """
    Returns all issued-book records, latest issued records first.

    select_related is used because the serializer reads book and student
    details from related models, such as book_name and student_name.
    """

    queryset = (
        IssueBook.objects.select_related("book", "student")
        .all()
        .order_by("-issue_date")
    )
    serializer_class = IssueBookSerializer