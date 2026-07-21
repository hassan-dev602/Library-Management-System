from django.db import models


class Book(models.Model):
    """
    Stores basic information about a book.

    The image field is optional, so a book can be created even if
    no cover image is uploaded.
    """

    id = models.AutoField(primary_key=True)

    book_name = models.CharField(
        max_length=255,
        verbose_name="Book Name",
    )

    author = models.CharField(
        max_length=255,
        verbose_name="Author",
    )

    isbn = models.CharField(
        max_length=50,
        verbose_name="ISBN",
    )

    image = models.ImageField(
        upload_to="book_images/",
        blank=True,
        null=True,
        verbose_name="Book Image",
    )

    def __str__(self):
        """Return the book name as the readable object name."""
        return self.book_name