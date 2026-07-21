from rest_framework import filters, viewsets

from .models import Book
from .pagination import BookPagination
from .serializers import BookSerializer


class BookViewSet(viewsets.ModelViewSet):
    """
    API viewset for managing books.

    Provides list, create, retrieve, update, and delete operations.
    The list endpoint returns the latest books first and supports searching
    by book name, author, or ISBN.
    """

    queryset = Book.objects.all().order_by("-id")
    serializer_class = BookSerializer
    pagination_class = BookPagination

    # Enables search using DRF's SearchFilter with the `?search=` query parameter.
    filter_backends = (filters.SearchFilter,)
    search_fields = (
        "book_name",
        "author",
        "isbn",
    )