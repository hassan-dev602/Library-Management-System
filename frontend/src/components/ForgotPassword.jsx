import { useCallback, useState } from "react";
import axios from "axios";
import {
  Backdrop,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PASSWORD_RESET_URL =
  "http://127.0.0.1:8000/api/accounts/password-reset/";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = useCallback(
    async (event) => {
      event.preventDefault();

      const trimmedEmail = email.trim();

      if (!trimmedEmail) {
        toast.error("Please enter your email");
        return;
      }

      try {
        setLoading(true);

        // Sends the email to the DRF backend so it can generate and email the reset link.
        const response = await axios.post(PASSWORD_RESET_URL, {
          email: trimmedEmail,
        });

        toast.success(
          response.data?.message || "Password reset link sent to your email!"
        );

        setEmail("");
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
            error.response?.data?.detail ||
            "Something went wrong. Please try again."
        );
      } finally {
        setLoading(false);
      }
    },
    [email]
  );

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#f3f4f6",
        px: { xs: 2, sm: 3 },
        py: 4,
      }}
    >
      <Backdrop
        open={loading}
        sx={{
          color: "#fff",
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <CircularProgress color="inherit" />
      </Backdrop>

      <Card
        elevation={4}
        sx={{
          width: "100%",
          maxWidth: 480,
          borderRadius: 4,
        }}
      >
        <CardContent
          component="form"
          onSubmit={handleSend}
          sx={{
            p: { xs: 3, sm: 4 },
          }}
        >
          <Stack spacing={3} alignItems="center">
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
              <MailOutlineIcon sx={{ fontSize: 42, color: "#1A4D8F" }} />
            </Box>

            <Box sx={{ textAlign: "center" }}>
              <Typography
                variant="h5"
                component="h1"
                sx={{
                  fontWeight: 700,
                  color: "#1A4D8F",
                  mb: 1,
                  fontSize: { xs: "1.35rem", sm: "1.5rem" },
                }}
              >
                Forgot Password?
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  maxWidth: 360,
                }}
              >
                Enter your registered email address and we will send you a
                password reset link.
              </Typography>
            </Box>

            <TextField
              fullWidth
              required
              type="email"
              label="Email Address"
              variant="outlined"
              value={email}
              disabled={loading}
              onChange={(event) => setEmail(event.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MailOutlineIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                py: 1.2,
                fontSize: 16,
                fontWeight: 600,
                textTransform: "none",
                bgcolor: "#1A4D8F",
                borderRadius: 2,
                "&:hover": {
                  bgcolor: "#153f75",
                },
              }}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ForgotPassword;