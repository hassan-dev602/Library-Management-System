from django.db import models


class Student(models.Model):
    """
    Stores basic student information.

    The student ID is unique, so each student can be identified clearly
    when issuing books or managing library records.
    """

    id = models.AutoField(primary_key=True)

    stud_name = models.CharField(
        max_length=100,
        verbose_name="Student Name",
    )

    stud_id = models.CharField(
        max_length=50,
        unique=True,
        verbose_name="Student ID",
    )

    phonenumber = models.CharField(
        max_length=15,
        verbose_name="Phone Number",
    )

    student_class = models.CharField(
        max_length=20,
        verbose_name="Class",
    )

    def __str__(self):
        """Return the student name as the readable object name."""
        return self.stud_name