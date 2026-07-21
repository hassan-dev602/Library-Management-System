import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import SaveIcon from "@mui/icons-material/Save";
import { toast } from "react-toastify";

import axiosInstance from "../utils/axiosInstance";

const INITIAL_FORM_DATA = {
  selectedBook: "",
  selectedStudent: "",
  returnDate: "",
};

const getApiList = (data) => {
  // Supports both normal array responses and paginated DRF responses.
  if (Array.isArray(data)) return data;
  return data?.results || [];
};

const getIssueBookErrorMessage = (error) => {
  const errorData = error.response?.data;

  if (errorData?.message) return errorData.message;
  if (errorData?.detail) return errorData.detail;
  if (errorData?.book?.length) return `Book: ${errorData.book[0]}`;
  if (errorData?.student?.length) return `Student: ${errorData.student[0]}`;
  if (errorData?.return_date?.length) {
    return `Return Date: ${errorData.return_date[0]}`;
  }
  if (errorData?.non_field_errors?.length) return errorData.non_field_errors[0];

  return "Failed to issue the book!";
};

const IssueBook = ({ onIssueSuccess }) => {
  const [books, setBooks] = useState([]);
  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchDropdownData = useCallback(async () => {
    try {
      setFetchingData(true);
      setErrorMessage("");

      // Load books and students together because both dropdowns are required.
      const [booksResponse, studentsResponse] = await Promise.all([
        axiosInstance.get("/issue-book/books/"),
        axiosInstance.get("/issue-book/students/"),
      ]);

      setBooks(getApiList(booksResponse.data));
      setStudents(getApiList(studentsResponse.data));
    } catch (error) {
      setErrorMessage("Failed to fetch books or students.");
      toast.error("Failed to fetch books or students!");
    } finally {
      setFetchingData(false);
    }
  }, []);

  useEffect(() => {
    fetchDropdownData();
  }, [fetchDropdownData]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleIssueBook = async (event) => {
    event.preventDefault();

    const { selectedBook, selectedStudent, returnDate } = formData;

    if (!selectedBook || !selectedStudent || !returnDate) {
      toast.error("Please fill all fields!");
      return;
    }

    try {
      setLoading(true);

      // Payload field names match the Django REST Framework serializer.
      await axiosInstance.post("/issue-book/", {
        book: selectedBook,
        student: selectedStudent,
        return_date: returnDate,
      });

      toast.success("Book issued successfully!");
      setFormData(INITIAL_FORM_DATA);

      if (onIssueSuccess) {
        onIssueSuccess();
      }
    } catch (error) {
      toast.error(getIssueBookErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const isBusy = loading || fetchingData;

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100dvh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        px: { xs: 2, sm: 3 },
        py: { xs: 3, sm: 5 },
      }}
    >
      <Card
        elevation={3}
        sx={{
          width: "100%",
          maxWidth: 560,
          borderRadius: 4,
        }}
      >
        <CardContent
          component="form"
          onSubmit={handleIssueBook}
          sx={{
            p: { xs: 3, sm: 4 },
          }}
        >
          <Stack spacing={3}>
            <Stack spacing={1} alignItems="center" textAlign="center">
              <Box
                sx={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  bgcolor: "rgba(26, 77, 143, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AssignmentTurnedInIcon
                  sx={{ fontSize: 42, color: "#1A4D8F" }}
                />
              </Box>

              <Typography
                variant="h4"
                component="h1"
                sx={{
                  fontWeight: 700,
                  color: "#1A4D8F",
                  fontSize: { xs: "1.7rem", sm: "2rem" },
                }}
              >
                Issue Book
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  maxWidth: 420,
                }}
              >
                Select a book, choose a student, and set the expected return
                date.
              </Typography>
            </Stack>

            {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

            {fetchingData ? (
              <Box
                sx={{
                  py: 5,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <CircularProgress />
              </Box>
            ) : (
              <>
                <FormControl fullWidth required disabled={isBusy}>
                  <InputLabel id="book-select-label">Book Name</InputLabel>
                  <Select
                    labelId="book-select-label"
                    name="selectedBook"
                    value={formData.selectedBook}
                    label="Book Name"
                    onChange={handleChange}
                  >
                    <MenuItem value="">
                      <em>Select Book</em>
                    </MenuItem>

                    {books.map((book) => (
                      <MenuItem key={book.id} value={book.id}>
                        {book.book_name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl fullWidth required disabled={isBusy}>
                  <InputLabel id="student-select-label">Student Name</InputLabel>
                  <Select
                    labelId="student-select-label"
                    name="selectedStudent"
                    value={formData.selectedStudent}
                    label="Student Name"
                    onChange={handleChange}
                  >
                    <MenuItem value="">
                      <em>Select Student</em>
                    </MenuItem>

                    {students.map((student) => (
                      <MenuItem key={student.id} value={student.id}>
                        {student.stud_name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  fullWidth
                  required
                  type="date"
                  label="Return Date"
                  name="returnDate"
                  value={formData.returnDate}
                  onChange={handleChange}
                  disabled={isBusy}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={isBusy}
                  startIcon={
                    loading ? (
                      <CircularProgress size={18} color="inherit" />
                    ) : (
                      <SaveIcon />
                    )
                  }
                  sx={{
                    height: 50,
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
                  {loading ? "Issuing..." : "Issue Book"}
                </Button>
              </>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default IssueBook;