import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import {
  Alert,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import { toast } from "react-toastify";

const ISSUED_BOOKS_URL =
  "http://127.0.0.1:8000/api/issue-book/list/";

const AssignBooks = ({ refreshFlag }) => {
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchIssuedBooks = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      // Fetch issued-book records from the DRF backend.
      const response = await axios.get(ISSUED_BOOKS_URL);

      /*
        Supports both response formats:
        1. Direct array: [...]
        2. Paginated DRF response: { results: [...] }
      */
      const booksData = Array.isArray(response.data)
        ? response.data
        : response.data?.results || [];

      setIssuedBooks(booksData);
    } catch (error) {
      setErrorMessage("Failed to fetch issued books.");
      toast.error("Failed to fetch issued books!");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isComponentMounted = true;

    const loadIssuedBooks = async () => {
      try {
        setLoading(true);
        setErrorMessage("");

        const response = await axios.get(ISSUED_BOOKS_URL);

        const booksData = Array.isArray(response.data)
          ? response.data
          : response.data?.results || [];

        if (isComponentMounted) {
          setIssuedBooks(booksData);
        }
      } catch (error) {
        if (isComponentMounted) {
          setErrorMessage("Failed to fetch issued books.");
          toast.error("Failed to fetch issued books!");
        }
      } finally {
        if (isComponentMounted) {
          setLoading(false);
        }
      }
    };

    loadIssuedBooks();

    return () => {
      isComponentMounted = false;
    };
  }, [refreshFlag]);

  return (
    <Box
      sx={{
        width: "100%",
      }}
    >
      <Card
        elevation={3}
        sx={{
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <CardContent
          sx={{
            p: { xs: 2, sm: 3 },
          }}
        >
          <Stack spacing={3}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={1.5}
            >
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
                <AssignmentTurnedInIcon
                  sx={{
                    fontSize: 30,
                    color: "#1A4D8F",
                  }}
                />
              </Box>

              <Box>
                <Typography
                  variant="h4"
                  component="h1"
                  sx={{
                    fontWeight: 700,
                    color: "#1A4D8F",
                    fontSize: { xs: "1.5rem", sm: "1.8rem", md: "2rem" },
                  }}
                >
                  Issued Books
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: "text.secondary",
                    mt: 0.5,
                  }}
                >
                  View all books currently issued to students.
                </Typography>
              </Box>
            </Stack>

            {errorMessage && (
              <Alert severity="error">
                {errorMessage}
              </Alert>
            )}

            {loading ? (
              <Box
                sx={{
                  py: 6,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <CircularProgress />
              </Box>
            ) : (
              <TableContainer
                component={Paper}
                variant="outlined"
                sx={{
                  borderRadius: 2,
                  overflowX: "auto",
                }}
              >
                <Table sx={{ minWidth: 700 }}>
                  <TableHead>
                    <TableRow
                      sx={{
                        bgcolor: "#1e1e2f",
                      }}
                    >
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        #
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        Book Name
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        Student Name
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        Issue Date
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 700 }}>
                        Return Date
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {issuedBooks.length > 0 ? (
                      issuedBooks.map((item, index) => (
                        <TableRow
                          key={item.id}
                          hover
                          sx={{
                            "&:last-child td": {
                              borderBottom: 0,
                            },
                          }}
                        >
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>{item.book_name}</TableCell>
                          <TableCell>{item.student_name}</TableCell>
                          <TableCell>{item.issue_date}</TableCell>
                          <TableCell>{item.return_date}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5}>
                          <Box
                            sx={{
                              py: 5,
                              textAlign: "center",
                            }}
                          >
                            <Typography
                              variant="body1"
                              sx={{
                                color: "text.secondary",
                                fontWeight: 600,
                              }}
                            >
                              No books issued yet
                            </Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AssignBooks;