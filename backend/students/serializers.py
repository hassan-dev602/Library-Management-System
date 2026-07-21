from rest_framework import serializers

from .models import Student


class StudentSerializer(serializers.ModelSerializer):
    """
    Serializer for the Student model.

    This serializer is used to convert student records into JSON responses
    and validate incoming data when creating or updating students.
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