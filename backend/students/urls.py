from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import StudentViewSet


router = DefaultRouter()

# Registers all standard CRUD routes for student records.
# Example routes: /students/, /students/<id>/
router.register("students", StudentViewSet, basename="students")


urlpatterns = [
    path("", include(router.urls)),
]