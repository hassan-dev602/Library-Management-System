from rest_framework.pagination import PageNumberPagination


class BookPagination(PageNumberPagination):
    """
    Pagination class for book list APIs.

    By default, each page returns 5 books. The frontend can request
    a specific page using the `?page=` query parameter.
    """

    page_size = 5
    page_query_param = "page"