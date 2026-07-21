from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import BookViewSet


router = DefaultRouter()

# Registers all standard CRUD routes for the BookViewSet.
# Example routes: /books/, /books/<id>/
router.register("books", BookViewSet, basename="books")


urlpatterns = [
    path("", include(router.urls)),
]