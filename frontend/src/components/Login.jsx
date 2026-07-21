import { useCallback, useState } from "react";
import axios from "axios";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import BookIcon from "@mui/icons-material/Book";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Link, useNavigate } from "react-router-dom";

import LoaderOverlay from "../components/LoaderOverlay";

const LOGIN_URL = "http://127.0.0.1:8000/api/accounts/login/";

const getLoginErrorMessage = (error) => {
  const errorData = error.response?.data;

  if (errorData?.message) return errorData.message;
  if (errorData?.detail) return errorData.detail;
  if (errorData?.non_field_errors?.length) return errorData.non_field_errors[0];

  return "Invalid credentials";
};

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = useCallback(
    async (event) => {
      event.preventDefault();

      const trimmedEmail = email.trim();

      if (!trimmedEmail || !password) {
        setError("Please enter both email and password.");
        return;
      }

      try {
        setError("");
        setLoading(true);

        // Sends login credentials to the DRF backend and receives JWT tokens.
        const response = await axios.post(LOGIN_URL, {
          email: trimmedEmail,
          password,
        });

        const { access_token, refresh_token, full_name } = response.data;

        localStorage.setItem("access_token", access_token);
        localStorage.setItem("refresh_token", refresh_token);
        localStorage.setItem("full_name", full_name);

        navigate("/");
      } catch (error) {
        setError(getLoginErrorMessage(error));
      } finally {
        setLoading(false);
      }
    },
    [email, password, navigate]
  );

  const handleTogglePassword = () => {
    setShowPassword((previousValue) => !previousValue);
  };

  return (
    <>
      {loading && <LoaderOverlay />}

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
            onSubmit={handleLogin}
            sx={{
              p: { xs: 3, sm: 4 },
            }}
          >
            <Stack spacing={2.5} alignItems="center">
              <Box
                sx={{
                  width: 76,
                  height: 76,
                  borderRadius: "50%",
                  bgcolor: "rgba(26, 77, 143, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <BookIcon sx={{ fontSize: 44, color: "#1A4D8F" }} />
              </Box>

              <Box sx={{ textAlign: "center" }}>
                <Typography
                  variant="h5"
                  component="h1"
                  sx={{
                    fontWeight: 700,
                    color: "#1A4D8F",
                    fontSize: { xs: "1.3rem", sm: "1.5rem" },
                    mb: 0.5,
                  }}
                >
                  Library Management System
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 600,
                    color: "text.secondary",
                  }}
                >
                  Welcome Back, Admin
                </Typography>
              </Box>

              {error && (
                <Alert severity="error" sx={{ width: "100%" }}>
                  {error}
                </Alert>
              )}

              <TextField
                fullWidth
                required
                type="email"
                label="Email"
                variant="outlined"
                value={email}
                disabled={loading}
                onChange={(event) => setEmail(event.target.value)}
                sx={{
                  bgcolor: "#f8fafc",
                  borderRadius: 1,
                }}
              />

              <TextField
                fullWidth
                required
                label="Password"
                type={showPassword ? "text" : "password"}
                variant="outlined"
                value={password}
                disabled={loading}
                onChange={(event) => setPassword(event.target.value)}
                sx={{
                  bgcolor: "#f8fafc",
                  borderRadius: 1,
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        edge="end"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        onClick={handleTogglePassword}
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
                  borderRadius: 2,
                  bgcolor: "#1A4D8F",
                  "&:hover": {
                    bgcolor: "#153f75",
                  },
                }}
              >
                {loading ? "Logging in..." : "Login"}
              </Button>

              <Typography
                component={Link}
                to="/forgot-password"
                variant="body2"
                sx={{
                  color: "#1A4D8F",
                  fontWeight: 700,
                  textDecoration: "none",
                  "&:hover": {
                    textDecoration: "underline",
                  },
                }}
              >
                Forgot Password?
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </>
  );
};

export default Login;