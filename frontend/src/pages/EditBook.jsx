import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  CircularProgress,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

const API_BASE_URL = "http://127.0.0.1:8000/api";
const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

/**
 * Builds a correct image URL for both absolute and relative image paths.
 * Django often returns image paths like "/media/books/image.jpg".
 */
const getImageUrl = (imagePath) => {
  if (!imagePath) return null;

  if (imagePath.startsWith("http")) {
    return imagePath;
  }

  if (imagePath.startsWith("/")) {
    return `${API_ORIGIN}${imagePath}`;
  }

  return `${API_BASE_URL}/${imagePath}`;
};

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [bookData, setBookData] = useState({
    book_name: "",
    author: "",
    isbn: "",
    image: null,
  });

  const [previewImage, setPreviewImage] = useState(null);
  const [previewObjectUrl, setPreviewObjectUrl] = useState(null);

  const [pageLoading, setPageLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchBookDetails = useCallback(async () => {
    setPageLoading(true);
    setErrorMessage("");

    try {
      const response = await axios.get(`${API_BASE_URL}/books/books/${id}/`);
      const { book_name, author, isbn, image } = response.data;

      setBookData({
        book_name: book_name || "",
        author: author || "",
        isbn: isbn || "",
        image: null,
      });

      setPreviewImage(getImageUrl(image));
    } catch (error) {
      console.error("Failed to fetch book details:", error);
      setErrorMessage("Failed to fetch book details. Please try again.");
      toast.error("Failed to fetch book details");
    } finally {
      setPageLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchBookDetails();
  }, [fetchBookDetails]);

  /**
   * Cleanup blob preview URLs to avoid memory leaks
   * when the user changes image multiple times.
   */
  useEffect(() => {
    return () => {
      if (previewObjectUrl) {
        URL.revokeObjectURL(previewObjectUrl);
      }
    };
  }, [previewObjectUrl]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setBookData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const objectUrl = URL.createObjectURL(file);

    setBookData((prevData) => ({
      ...prevData,
      image: file,
    }));

    setPreviewObjectUrl(objectUrl);
    setPreviewImage(objectUrl);
  };

  const handleSave = async (event) => {
    event.preventDefault();

    setSaving(true);

    try {
      const formData = new FormData();

      formData.append("book_name", bookData.book_name);
      formData.append("author", bookData.author);
      formData.append("isbn", bookData.isbn);

      // Only send a new image if the user selected one.
      if (bookData.image) {
        formData.append("image", bookData.image);
      }

      await axios.put(`${API_BASE_URL}/books/books/${id}/`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Record updated successfully!");
      navigate("/");
    } catch (error) {
      console.error("Failed to update record:", error);
      toast.error("Failed to update record");
    } finally {
      setSaving(false);
    }
  };

  if (pageLoading) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 3,
        }}
      >
        <Stack spacing={2} alignItems="center">
          <CircularProgress />
          <Typography variant="body1" color="text.secondary">
            Loading book details...
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 3 },
        maxWidth: 1200,
        mx: "auto",
      }}
    >
      <Stack spacing={3}>
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "1.7rem", sm: "2rem", md: "2.2rem" },
            }}
          >
            Edit Book
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Update book information and save changes to the library system.
          </Typography>
        </Box>

        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

        <Box
          component="form"
          onSubmit={handleSave}
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: { xs: 3, md: 4 },
            alignItems: "stretch",
          }}
        >
          {/* Book image preview section */}
          <Card
            elevation={3}
            sx={{
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Book Cover
              </Typography>

              {previewImage ? (
                <CardMedia
                  component="img"
                  image={previewImage}
                  alt={bookData.book_name || "Book cover preview"}
                  sx={{
                    width: "100%",
                    height: { xs: 280, sm: 380, md: 500 },
                    objectFit: "contain",
                    bgcolor: "grey.100",
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                />
              ) : (
                <Box
                  sx={{
                    width: "100%",
                    height: { xs: 280, sm: 380, md: 500 },
                    border: "1px dashed",
                    borderColor: "grey.400",
                    borderRadius: 2,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    bgcolor: "grey.50",
                    color: "text.secondary",
                  }}
                >
                  <Typography variant="body1">No Image</Typography>
                </Box>
              )}

              <Button
                variant="contained"
                component="label"
                fullWidth
                sx={{ mt: 3, py: 1.2, textTransform: "none" }}
              >
                Upload Image
                <input
                  type="file"
                  hidden
                  name="image"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </Button>
            </CardContent>
          </Card>

          {/* Book details form section */}
          <Paper
            elevation={3}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Stack spacing={3} sx={{ width: "100%" }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Book Details
              </Typography>

              <TextField
                label="Book Name"
                name="book_name"
                value={bookData.book_name}
                onChange={handleInputChange}
                fullWidth
                required
              />

              <TextField
                label="Author"
                name="author"
                value={bookData.author}
                onChange={handleInputChange}
                fullWidth
                required
              />

              <TextField
                label="ISBN"
                name="isbn"
                value={bookData.isbn}
                onChange={handleInputChange}
                fullWidth
                required
              />

              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={saving}
                sx={{
                  py: 1.2,
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                {saving ? (
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CircularProgress size={20} color="inherit" />
                    <span>Saving...</span>
                  </Stack>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </Stack>
          </Paper>
        </Box>
      </Stack>
    </Box>
  );
};

export default EditBook;