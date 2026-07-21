import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  IconButton,
  InputAdornment,
  Pagination,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import ImageNotSupportedIcon from "@mui/icons-material/ImageNotSupported";
import SearchIcon from "@mui/icons-material/Search";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = "http://127.0.0.1:8000/api";
const BACKEND_BASE_URL = "http://127.0.0.1:8000";
const BOOKS_URL = `${API_BASE_URL}/books/books/`;
const PAGE_SIZE = 5;

const getBookImageUrl = (imagePath) => {
  if (!imagePath) return "";

  if (imagePath.startsWith("http")) {
    return imagePath;
  }

  return imagePath.startsWith("/")
    ? `${BACKEND_BASE_URL}${imagePath}`
    : `${BACKEND_BASE_URL}/${imagePath}`;
};

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalBooks, setTotalBooks] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(totalBooks / PAGE_SIZE));
  }, [totalBooks]);

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      // Fetches paginated books from the DRF backend.
      const response = await axios.get(BOOKS_URL, {
        params: {
          search: activeSearch,
          page,
        },
      });

      setBooks(response.data?.results || []);
      setTotalBooks(response.data?.count || 0);
    } catch (error) {
      setErrorMessage("Failed to fetch books.");
      toast.error("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  }, [activeSearch, page]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();

    setPage(1);
    setActiveSearch(search.trim());
  };

  const handleClearSearch = () => {
    setSearch("");
    setActiveSearch("");
    setPage(1);
  };

  const handleDelete = async (bookId) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!isConfirmed) return;

    try {
      await axios.delete(`${BOOKS_URL}${bookId}/`);

      toast.success("Book deleted successfully!");
      fetchBooks();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.response?.data?.detail ||
          "Failed to delete book"
      );
    }
  };

  const handleEdit = (bookId) => {
    navigate(`/edit-book/${bookId}`);
  };

  const handlePageChange = (event, selectedPage) => {
    setPage(selectedPage);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Stack spacing={3}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
          spacing={2}
        >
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
              Books List
            </Typography>

            <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
              Manage books, search records, edit details, and remove books.
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate("/add-book")}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2,
              bgcolor: "#1A4D8F",
              "&:hover": {
                bgcolor: "#153f75",
              },
            }}
          >
            Add Book
          </Button>
        </Stack>

        <Card elevation={3} sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
            <Stack spacing={2.5}>
              <Box
                component="form"
                onSubmit={handleSearchSubmit}
                sx={{
                  display: "flex",
                  gap: 1.5,
                  flexDirection: { xs: "column", sm: "row" },
                  maxWidth: 620,
                }}
              >
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Search by book name, author, or ISBN"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  sx={{
                    px: 3,
                    textTransform: "none",
                    fontWeight: 700,
                    borderRadius: 2,
                    bgcolor: "#1A4D8F",
                    "&:hover": {
                      bgcolor: "#153f75",
                    },
                  }}
                >
                  Search
                </Button>

                {activeSearch && (
                  <Button
                    variant="outlined"
                    onClick={handleClearSearch}
                    disabled={loading}
                    sx={{
                      px: 3,
                      textTransform: "none",
                      fontWeight: 700,
                      borderRadius: 2,
                    }}
                  >
                    Clear
                  </Button>
                )}
              </Box>

              {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

              <TableContainer
                component={Paper}
                variant="outlined"
                sx={{
                  borderRadius: 2,
                  overflowX: "auto",
                }}
              >
                <Table sx={{ minWidth: 800 }}>
                  <TableHead>
                    <TableRow sx={{ bgcolor: "#1e1e2f" }}>
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        Book Name
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        Author
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        ISBN
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        Book Image
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{ color: "white", fontWeight: 700 }}
                      >
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {loading ? (
                      <TableRow>
                        <TableCell colSpan={5}>
                          <Box
                            sx={{
                              py: 6,
                              display: "flex",
                              justifyContent: "center",
                            }}
                          >
                            <CircularProgress />
                          </Box>
                        </TableCell>
                      </TableRow>
                    ) : books.length > 0 ? (
                      books.map((book) => (
                        <TableRow key={book.id} hover>
                          <TableCell sx={{ fontWeight: 600 }}>
                            {book.book_name}
                          </TableCell>
                          <TableCell>{book.author}</TableCell>
                          <TableCell>{book.isbn}</TableCell>
                          <TableCell>
                            {book.image ? (
                              <Avatar
                                variant="rounded"
                                src={getBookImageUrl(book.image)}
                                alt={book.book_name}
                                sx={{
                                  width: 64,
                                  height: 64,
                                  bgcolor: "#f3f4f6",
                                }}
                              />
                            ) : (
                              <Stack
                                direction="row"
                                spacing={1}
                                alignItems="center"
                                sx={{ color: "text.secondary" }}
                              >
                                <ImageNotSupportedIcon fontSize="small" />
                                <Typography variant="body2">
                                  No Image
                                </Typography>
                              </Stack>
                            )}
                          </TableCell>
                          <TableCell align="center">
                            <Stack
                              direction="row"
                              spacing={1}
                              justifyContent="center"
                            >
                              <Tooltip title="Edit book">
                                <IconButton
                                  size="small"
                                  onClick={() => handleEdit(book.id)}
                                  sx={{
                                    color: "#f59e0b",
                                    bgcolor: "rgba(245, 158, 11, 0.08)",
                                    "&:hover": {
                                      bgcolor: "rgba(245, 158, 11, 0.16)",
                                    },
                                  }}
                                >
                                  <EditIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>

                              <Tooltip title="Delete book">
                                <IconButton
                                  size="small"
                                  onClick={() => handleDelete(book.id)}
                                  sx={{
                                    color: "#dc2626",
                                    bgcolor: "rgba(220, 38, 38, 0.08)",
                                    "&:hover": {
                                      bgcolor: "rgba(220, 38, 38, 0.16)",
                                    },
                                  }}
                                >
                                  <DeleteIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5}>
                          <Box sx={{ py: 6, textAlign: "center" }}>
                            <Typography
                              variant="body1"
                              sx={{
                                color: "text.secondary",
                                fontWeight: 600,
                              }}
                            >
                              No books found
                            </Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems="center"
                spacing={2}
              >
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Total Books: {totalBooks}
                </Typography>

                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={handlePageChange}
                  color="primary"
                  shape="rounded"
                  disabled={loading}
                />
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
};

export default Dashboard;