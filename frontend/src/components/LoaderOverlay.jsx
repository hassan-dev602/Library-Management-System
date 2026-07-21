import React from "react";
import { Backdrop, Box, CircularProgress, Typography } from "@mui/material";

/**
 * LoaderOverlay Component
 *
 * Displays a full-screen loading overlay.
 * Useful when waiting for API responses, form submissions, or page data loading.
 *
 * Props:
 * - open: controls whether the loader is visible
 * - message: optional text shown under the loader
 */
const LoaderOverlay = ({ open = true, message = "Loading, please wait..." }) => {
  return (
    <Backdrop
      open={open}
      role="status"
      aria-live="polite"
      aria-label={message}
      sx={{
        zIndex: (theme) => theme.zIndex.modal + 1,
        backgroundColor: "rgba(15, 23, 42, 0.65)",
        backdropFilter: "blur(3px)",
        color: "#ffffff",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          px: { xs: 2, sm: 3 },
          py: { xs: 2, sm: 3 },
          textAlign: "center",
        }}
      >
        {/* MUI spinner gives a clean and professional loading indicator */}
        <CircularProgress color="inherit" size={44} thickness={4} />

        {message && (
          <Typography
            variant="body1"
            sx={{
              fontWeight: 500,
              fontSize: { xs: "0.9rem", sm: "1rem" },
            }}
          >
            {message}
          </Typography>
        )}
      </Box>
    </Backdrop>
  );
};

export default LoaderOverlay;