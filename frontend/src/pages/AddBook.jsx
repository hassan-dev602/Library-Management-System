import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import {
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
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import SaveIcon from "@mui/icons-material/Save";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ADD_BOOK_URL = "http://127.0.0.1:8000/api/books/books/";

const INITIAL_BOOK_DATA = {
  book_name: "",
  author: "",
  isbn: "",
  image: null,
};

const AddBook = () => {
  const navigate = useNavigate();

  const [bookData, setBookData] = useState(INITIAL_BOOK_DATA);
  const [previewImage, setPreviewImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = useCallback((event) => {
    const { name, value, files } = event.target;

    if (name === "image") {
      const selectedImage = files?.[0];

      if (!selectedImage) return;

      setBookData((previousData) => ({
        ...previousData,
        image: selectedImage,
      }));

      setPreviewImage(URL.createObjectURL(selectedImage));
      return;
    }

    setBookData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }, []);

  useEffect(() => {
    // Revoke the temporary image URL when the component unmounts or image changes.
    return () => {
      if (previewImage) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);

  const handleSave = useCallback(
    async (event) => {
      event.preventDefault();

      const trimmedBookName = bookData.book_name.trim();
      const trimmedAuthor = bookData.author.trim();
      const trimmedIsbn = bookData.isbn.trim();

      if (!trimmedBookName || !trimmedAuthor || !trimmedIsbn) {
        toast.error("Please fill all required fields");
        return;
      }

      const formData = new FormData();
      formData.append("book_name", trimmedBookName);
      formData.append("author", trimmedAuthor);
      formData.append("isbn", trimmedIsbn);

      if (bookData.image) {
        formData.append("image", bookData.image);
      }

      try {
        setLoading(true);

        // Sends multipart form data because the request may include an image file.
        await axios.post(ADD_BOOK_URL, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        toast.success("Book added successfully!");
        navigate("/");
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
            error.response?.data?.detail ||
            "Failed to add book"
        );
      } finally {
        setLoading(false);
      }
    },
    [bookData, navigate]
  );

  return (
    <Box
      sx={{
        width: "100%",
      }}
    >
      <Stack spacing={3}>
        <Box>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: 700,
              color: "#1A4D8F",
              fontSize: { xs: "1.7rem", sm: "2rem", md: "2.2rem" },
            }}
          >
            Add Book
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              mt: 0.5,
            }}
          >
            Fill in the book details and upload a cover image if available.
          </Typography>
        </Box>

        <Box
          component="form"
          onSubmit={handleSave}
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 3,
            alignItems: "stretch",
          }}
        >
          <Card
            elevation={3}
            sx={{
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <CardContent>
              <Stack spacing={2.5}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: "#1A4D8F",
                  }}
                >
                  Book Cover
                </Typography>

                {previewImage ? (
                  <CardMedia
                    component="img"
                    image={previewImage}
                    alt={bookData.book_name || "Book cover preview"}
                    sx={{
                      width: "100%",
                      height: { xs: 260, sm: 360, md: 430 },
                      objectFit: "contain",
                      bgcolor: "#f8fafc",
                      borderRadius: 2,
                      border: "1px solid #e5e7eb",
                    }}
                  />
                ) : (
                  <Paper
                    variant="outlined"
                    sx={{
                      width: "100%",
                      height: { xs: 260, sm: 360, md: 430 },
                      borderStyle: "dashed",
                      borderRadius: 2,
                      bgcolor: "#f8fafc",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Stack spacing={1} alignItems="center">
                      <ImageOutlinedIcon
                        sx={{
                          fontSize: 52,
                          color: "text.secondary",
                        }}
                      />

                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          fontWeight: 600,
                        }}
                      >
                        No image selected
                      </Typography>
                    </Stack>
                  </Paper>
                )}

                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<CloudUploadIcon />}
                  disabled={loading}
                  sx={{
                    textTransform: "none",
                    fontWeight: 700,
                    borderRadius: 2,
                    py: 1,
                  }}
                >
                  Upload Image
                  <input
                    type="file"
                    hidden
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                  />
                </Button>
              </Stack>
            </CardContent>
          </Card>

          <Card
            elevation={3}
            sx={{
              borderRadius: 3,
            }}
          >
            <CardContent
              sx={{
                height: "100%",
                p: { xs: 2.5, sm: 3 },
              }}
            >
              <Stack
                spacing={2.5}
                sx={{
                  height: "100%",
                  justifyContent: "center",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: "#1A4D8F",
                  }}
                >
                  Book Details
                </Typography>

                <TextField
                  fullWidth
                  required
                  label="Book Name"
                  name="book_name"
                  value={bookData.book_name}
                  onChange={handleChange}
                  disabled={loading}
                />

                <TextField
                  fullWidth
                  required
                  label="Author"
                  name="author"
                  value={bookData.author}
                  onChange={handleChange}
                  disabled={loading}
                />

                <TextField
                  fullWidth
                  required
                  label="ISBN"
                  name="isbn"
                  value={bookData.isbn}
                  onChange={handleChange}
                  disabled={loading}
                />

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={loading}
                  startIcon={
                    loading ? (
                      <CircularProgress size={18} color="inherit" />
                    ) : (
                      <SaveIcon />
                    )
                  }
                  sx={{
                    mt: 1,
                    py: 1.2,
                    fontSize: 16,
                    fontWeight: 700,
                    textTransform: "none",
                    bgcolor: "#1A4D8F",
                    borderRadius: 2,
                    "&:hover": {
                      bgcolor: "#153f75",
                    },
                  }}
                >
                  {loading ? "Saving..." : "Save Book"}
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Box>
      </Stack>
    </Box>
  );
};

export default AddBook;