import { useCallback, useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";
import SaveIcon from "@mui/icons-material/Save";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ADD_STUDENT_URL =
  "http://127.0.0.1:8000/api/students/students/";

const INITIAL_STUDENT_DATA = {
  stud_name: "",
  stud_id: "",
  phonenumber: "",
  student_class: "",
};

const getStudentErrorMessage = (error) => {
  const errorData = error.response?.data;

  if (errorData?.message) return errorData.message;
  if (errorData?.detail) return errorData.detail;
  if (errorData?.stud_id?.length) return `Student ID: ${errorData.stud_id[0]}`;
  if (errorData?.phonenumber?.length) {
    return `Phone Number: ${errorData.phonenumber[0]}`;
  }
  if (errorData?.non_field_errors?.length) return errorData.non_field_errors[0];

  return "Failed to add student";
};

const AddStudent = () => {
  const navigate = useNavigate();

  const [studentData, setStudentData] = useState(INITIAL_STUDENT_DATA);
  const [loading, setLoading] = useState(false);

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
        setLoading(true);

        // Sends the student form data to the DRF backend using the same field names.
        await axios.post(ADD_STUDENT_URL, payload);

        toast.success("Student added successfully!");
        navigate("/student-list");
      } catch (error) {
        toast.error(getStudentErrorMessage(error));
      } finally {
        setLoading(false);
      }
    },
    [studentData, navigate]
  );

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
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
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <PersonAddAltIcon sx={{ fontSize: 42, color: "#1A4D8F" }} />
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
                Add Student
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  maxWidth: 420,
                }}
              >
                Enter the student details below to add a new student record.
              </Typography>
            </Stack>

            <TextField
              fullWidth
              required
              label="Student Name"
              name="stud_name"
              value={studentData.stud_name}
              onChange={handleChange}
              disabled={loading}
            />

            <TextField
              fullWidth
              required
              label="Student ID"
              name="stud_id"
              value={studentData.stud_id}
              onChange={handleChange}
              disabled={loading}
            />

            <TextField
              fullWidth
              required
              label="Phone Number"
              name="phonenumber"
              value={studentData.phonenumber}
              onChange={handleChange}
              disabled={loading}
            />

            <TextField
              fullWidth
              required
              label="Class"
              name="student_class"
              value={studentData.student_class}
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
              {loading ? "Saving..." : "Save Student"}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AddStudent;