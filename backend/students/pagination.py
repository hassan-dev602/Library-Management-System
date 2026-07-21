from rest_framework.pagination import PageNumberPagination


class StudentPagination(PageNumberPagination):
    """
    Pagination class for student list APIs.

    By default, each page returns 5 students. The frontend can request
    a specific page using `?page=` and can control page size using
    `?page_size=`, up to the maximum limit.
    """

    page_size = 5
    page_query_param = "page"
    page_size_query_param = "page_size"
    max_page_size = 100