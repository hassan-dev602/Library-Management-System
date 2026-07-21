import { useCallback, useState } from "react";
import axios from "axios";
import {
  Backdrop,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import LockResetIcon from "@mui/icons-material/LockReset";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";

const RESET_PASSWORD_URL =
  "http://127.0.0.1:8000/api/accounts/password-reset-complete/";

const getResetPasswordErrorMessage = (error) => {
  const errorData = error.response?.data;

  if (errorData?.message) return errorData.message;
  if (errorData?.detail) return errorData.detail;
  if (errorData?.password?.length) return errorData.password[0];
  if (errorData?.confirm_password?.length) return errorData.confirm_password[0];
  if (errorData?.non_field_errors?.length) return errorData.non_field_errors[0];

  return "Something went wrong. Please try again.";
};

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const { uidb64, token } = useParams();
  const navigate = useNavigate();

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();

      if (!password || !confirmPassword) {
        toast.error("Please fill all fields");
        return;
      }

      if (password.length < 6) {
        toast.error("Password must be at least 6 characters long");
        return;
      }

      if (password !== confirmPassword) {
        toast.error("Passwords do not match");
        return;
      }

      if (!uidb64 || !token) {
        toast.error("Invalid password reset link");
        return;
      }

      try {
        setLoading(true);

        // Sends the new password with uid/token so the DRF backend can verify and update it.
        const response = await axios.patch(RESET_PASSWORD_URL, {
          password,
          confirm_password: confirmPassword,
          uidb64,
          token,
        });

        toast.success(
          response.data?.message || "Password has been reset successfully!"
        );

        navigate("/login");
      } catch (error) {
        toast.error(getResetPasswordErrorMessage(error));
      } finally {
        setLoading(false);
      }
    },
    [password, confirmPassword, uidb64, token, navigate]
  );

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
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
          maxWidth: 500,
          borderRadius: 4,
        }}
      >
        <CardContent
          component="form"
          onSubmit={handleSubmit}
          sx={{
            p: { xs: 3, sm: 4 },
          }}
        >
          <Stack spacing={3} alignItems="center">
            <Box
              sx={{
                width: 76,
                height: 76,
                borderRadius: "50%",
                bgcolor: "rgba(26, 77, 143, 0.08)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <LockResetIcon sx={{ fontSize: 44, color: "#1A4D8F" }} />
            </Box>

            <Box sx={{ textAlign: "center" }}>
              <Typography
                variant="h5"
                component="h1"
                sx={{
                  fontWeight: 700,
                  color: "#1A4D8F",
                  fontSize: { xs: "1.35rem", sm: "1.5rem" },
                  mb: 1,
                }}
              >
                Reset Password
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  maxWidth: 360,
                }}
              >
                Enter your new password below. Make sure both password fields
                match.
              </Typography>
            </Box>

            <TextField
              fullWidth
              required
              label="New Password"
              type={showPassword ? "text" : "password"}
              variant="outlined"
              value={password}
              disabled={loading}
              onChange={(event) => setPassword(event.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      edge="end"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((prev) => !prev)}
                      onMouseDown={(event) => event.preventDefault()}
                    >
                      {showPassword ? (
                        <VisibilityOff sx={{ color: "#1A4D8F" }} />
                      ) : (
                        <Visibility sx={{ color: "#1A4D8F" }} />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              required
              label="Confirm Password"
              type={showConfirmPassword ? "text" : "password"}
              variant="outlined"
              value={confirmPassword}
              disabled={loading}
              onChange={(event) => setConfirmPassword(event.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      edge="end"
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      onMouseDown={(event) => event.preventDefault()}
                    >
                      {showConfirmPassword ? (
                        <VisibilityOff sx={{ color: "#1A4D8F" }} />
                      ) : (
                        <Visibility sx={{ color: "#1A4D8F" }} />
                      )}
                    </IconButton>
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
              {loading ? "Resetting..." : "Reset Password"}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ResetPassword;