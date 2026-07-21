from rest_framework import viewsets
from rest_framework.filters import SearchFilter

from .models import Student
from .pagination import StudentPagination
from .serializers import StudentSerializer


class StudentViewSet(viewsets.ModelViewSet):
    """
    API viewset for managing student records.

    Provides list, create, retrieve, update, and delete operations.
    The list endpoint is paginated and supports searching by student name,
    student ID, phone number, and class.
    """

    queryset = Student.objects.all().order_by("id")
    serializer_class = StudentSerializer
    pagination_class = StudentPagination

    # Enables search using DRF's SearchFilter with the `?search=` query parameter.
    filter_backends = (SearchFilter,)

    search_fields = (
        "stud_name",
        "stud_id",
        "phonenumber",
        "student_class",
    )