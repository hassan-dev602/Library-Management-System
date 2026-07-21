from rest_framework import serializers

from books.models import Book
from students.models import Student

from .models import IssueBook


class BookSerializer(serializers.ModelSerializer):
    """
    Serializer for basic book information.

    This can be used when book details need to be displayed in issue-book
    related screens or dropdowns.
    """

    class Meta:
        model = Book
        fields = [
            "id",
            "book_name",
            "author",
            "isbn",
            "image",
        ]


class StudentSerializer(serializers.ModelSerializer):
    """
    Serializer for basic student information.

    This can be used when student details need to be displayed in issue-book
    related screens or dropdowns.
    """

    class Meta:
        model = Student
        fields = [
            "id",
            "stud_name",
            "stud_id",
            "phonenumber",
            "student_class",
        ]


class IssueBookSerializer(serializers.ModelSerializer):
    """
    Serializer for issuing books to students.

    The `book` and `student` fields store the selected record IDs.
    The extra read-only fields are added so the frontend can show readable
    book and student names in tables without making extra API requests.
    """

    book_name = serializers.CharField(
        source="book.book_name",
        read_only=True,
    )

    student_name = serializers.CharField(
        source="student.stud_name",
        read_only=True,
    )

    class Meta:
        model = IssueBook
        fields = [
            "id",
            "book",
            "student",
            "book_name",
            "student_name",
            "issue_date",
            "return_date",
        ]

        read_only_fields = [
            "id",
            "issue_date",
            "book_name",
            "student_name",
        ]