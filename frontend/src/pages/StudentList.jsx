import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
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
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import axiosInstance from "../utils/axiosInstance";

const STUDENTS_URL = "/students/students/";
const PAGE_SIZE = 5;

const getStudentErrorMessage = (error, fallbackMessage) => {
  const errorData = error.response?.data;

  if (errorData?.message) return errorData.message;
  if (errorData?.detail) return errorData.detail;
  if (errorData?.non_field_errors?.length) return errorData.non_field_errors[0];

  return fallbackMessage;
};

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [activeSearch, setActiveSearch] = useState("");

  const [page, setPage] = useState(1);
  const [totalStudents, setTotalStudents] = useState(0);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(totalStudents / PAGE_SIZE));
  }, [totalStudents]);

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      // Fetch paginated students from the DRF backend.
      const response = await axiosInstance.get(STUDENTS_URL, {
        params: {
          search: activeSearch,
          page,
        },
      });

      setStudents(response.data?.results || []);
      setTotalStudents(response.data?.count || 0);
    } catch (error) {
      const message = getStudentErrorMessage(error, "Failed to fetch students");

      setErrorMessage(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [activeSearch, page]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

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

  const handleDelete = async (studentId) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!isConfirmed) return;

    try {
      setLoading(true);

      await axiosInstance.delete(`${STUDENTS_URL}${studentId}/`);

      toast.success("Student deleted successfully!");

      /*
        If the last item on the current page is deleted, move one page back.
        Otherwise, refresh the current page.
      */
      if (students.length === 1 && page > 1) {
        setPage((previousPage) => previousPage - 1);
      } else {
        fetchStudents();
      }
    } catch (error) {
      toast.error(getStudentErrorMessage(error, "Failed to delete student"));
    } finally {
      setLoading(false);
    }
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
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                bgcolor: "rgba(26, 77, 143, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <PeopleAltIcon sx={{ fontSize: 30, color: "#1A4D8F" }} />
            </Box>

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
                Student List
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  mt: 0.5,
                }}
              >
                Manage student records, search students, edit details, or delete
                records.
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate("/add-student")}
            disabled={loading}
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
            Add Student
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
                  placeholder="Search by name, ID, phone number, or class"
                  value={search}
                  disabled={loading}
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
                <Table sx={{ minWidth: 760 }}>
                  <TableHead>
                    <TableRow sx={{ bgcolor: "#1e1e2f" }}>
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        Student Name
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        Student ID
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        Phone Number
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        Class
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
                    ) : students.length > 0 ? (
                      students.map((student) => (
                        <TableRow key={student.id} hover>
                          <TableCell sx={{ fontWeight: 600 }}>
                            {student.stud_name}
                          </TableCell>
                          <TableCell>{student.stud_id}</TableCell>
                          <TableCell>{student.phonenumber}</TableCell>
                          <TableCell>{student.student_class}</TableCell>
                          <TableCell align="center">
                            <Stack
                              direction="row"
                              spacing={1}
                              justifyContent="center"
                            >
                              <Tooltip title="Edit student">
                                <IconButton
                                  size="small"
                                  disabled={loading}
                                  onClick={() =>
                                    navigate(`/edit-student/${student.id}`)
                                  }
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

                              <Tooltip title="Delete student">
                                <IconButton
                                  size="small"
                                  disabled={loading}
                                  onClick={() => handleDelete(student.id)}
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
                              No students found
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
                  Total Students: {totalStudents}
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

export default StudentList;