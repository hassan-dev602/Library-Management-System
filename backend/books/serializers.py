from rest_framework import serializers

from .models import Book


class BookSerializer(serializers.ModelSerializer):
    """
    Serializer for the Book model.

    This serializer is used to convert Book objects into JSON responses
    and validate incoming data when creating or updating books.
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

        # The image field is optional at the model level,
        # so books can be created without uploading a cover image.