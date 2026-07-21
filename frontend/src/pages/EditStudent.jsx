import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import EditNoteIcon from "@mui/icons-material/EditNote";
import SaveIcon from "@mui/icons-material/Save";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const API_BASE_URL = "http://127.0.0.1:8000/api";

const INITIAL_STUDENT_DATA = {
  stud_name: "",
  stud_id: "",
  phonenumber: "",
  student_class: "",
};

const getStudentErrorMessage = (error, fallbackMessage) => {
  const errorData = error.response?.data;

  if (errorData?.message) return errorData.message;
  if (errorData?.detail) return errorData.detail;
  if (errorData?.stud_name?.length) return `Student Name: ${errorData.stud_name[0]}`;
  if (errorData?.stud_id?.length) return `Student ID: ${errorData.stud_id[0]}`;
  if (errorData?.phonenumber?.length) {
    return `Phone Number: ${errorData.phonenumber[0]}`;
  }
  if (errorData?.student_class?.length) {
    return `Class: ${errorData.student_class[0]}`;
  }
  if (errorData?.non_field_errors?.length) return errorData.non_field_errors[0];

  return fallbackMessage;
};

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [studentData, setStudentData] = useState(INITIAL_STUDENT_DATA);
  const [fetching, setFetching] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const studentDetailUrl = `${API_BASE_URL}/students/students/${id}/`;

  useEffect(() => {
    let isMounted = true;

    const fetchStudent = async () => {
      try {
        setFetching(true);
        setErrorMessage("");

        const response = await axios.get(studentDetailUrl);

        if (!isMounted) return;

        setStudentData({
          stud_name: response.data?.stud_name || "",
          stud_id: response.data?.stud_id || "",
          phonenumber: response.data?.phonenumber || "",
          student_class: response.data?.student_class || "",
        });
      } catch (error) {
        if (!isMounted) return;

        const message = getStudentErrorMessage(
          error,
          "Failed to fetch student details"
        );

        setErrorMessage(message);
        toast.error(message);
      } finally {
        if (isMounted) {
          setFetching(false);
        }
      }
    };

    fetchStudent();

    return () => {
      isMounted = false;
    };
  }, [studentDetailUrl]);

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;

    setStudentData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }, []);

  const handleSave = useCallback(
    async (event) => {
      event.preventDefault();

      const payload = {
        stud_name: studentData.stud_name.trim(),
        stud_id: studentData.stud_id.trim(),
        phonenumber: studentData.phonenumber.trim(),
        student_class: studentData.student_class.trim(),
      };

      const hasEmptyField = Object.values(payload).some((value) => !value);

      if (hasEmptyField) {
        toast.error("Please fill all fields");
        return;
      }

      try {
        setSaving(true);

        // Sends updated student data using the same field names expected by the DRF backend.
        await axios.put(studentDetailUrl, payload);

        toast.success("Student updated successfully!");
        navigate("/student-list");
      } catch (error) {
        toast.error(getStudentErrorMessage(error, "Failed to update student"));
      } finally {
        setSaving(false);
      }
    },
    [studentData, studentDetailUrl, navigate]
  );

  const isBusy = fetching || saving;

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
          maxWidth: 620,
          borderRadius: 4,
        }}
      >
        <CardContent
          component="form"
          onSubmit={handleSave}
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
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <EditNoteIcon sx={{ fontSize: 42, color: "#1A4D8F" }} />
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
                Edit Student
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  maxWidth: 440,
                }}
              >
                Update the student information below and save the changes.
              </Typography>
            </Stack>

            {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

            {fetching ? (
              <Box
                sx={{
                  py: 6,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <CircularProgress />
              </Box>
            ) : (
              <>
                <TextField
                  fullWidth
                  required
                  label="Student Name"
                  name="stud_name"
                  value={studentData.stud_name}
                  onChange={handleChange}
                  disabled={isBusy}
                />

                <TextField
                  fullWidth
                  required
                  label="Student ID"
                  name="stud_id"
                  value={studentData.stud_id}
                  onChange={handleChange}
                  disabled={isBusy}
                />

                <TextField
                  fullWidth
                  required
                  label="Phone Number"
                  name="phonenumber"
                  value={studentData.phonenumber}
                  onChange={handleChange}
                  disabled={isBusy}
                />

                <TextField
                  fullWidth
                  required
                  label="Class"
                  name="student_class"
                  value={studentData.student_class}
                  onChange={handleChange}
                  disabled={isBusy}
                />

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1.5}
                >
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={isBusy}
                    startIcon={
                      saving ? (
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
                    {saving ? "Saving..." : "Save Changes"}
                  </Button>

                  <Button
                    variant="outlined"
                    fullWidth
                    disabled={isBusy}
                    onClick={() => navigate("/student-list")}
                    sx={{
                      height: 50,
                      fontSize: 16,
                      fontWeight: 700,
                      textTransform: "none",
                      borderRadius: 2,
                    }}
                  >
                    Cancel
                  </Button>
                </Stack>
              </>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default EditStudent;