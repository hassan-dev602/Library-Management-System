import {
  Box,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";

/**
 * TopBar displays the main header for the dashboard.
 *
 * The optional menu button can be used on mobile screens to open
 * a responsive sidebar drawer.
 */
const TopBar = ({ onMenuClick, showMenuButton = false }) => {
  return (
    <Box
      component="header"
      sx={{
        width: "100%",
        minHeight: { xs: 64, sm: 70 },
        bgcolor: "#1e1e2f",
        display: "flex",
        alignItems: "center",
        px: { xs: 2, sm: 3 },
        boxShadow: 2,
        boxSizing: "border-box",
        position: "sticky",
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar,
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        spacing={{ xs: 1.5, sm: 2 }}
        sx={{ width: "100%" }}
      >
        {showMenuButton && (
          <IconButton
            edge="start"
            color="inherit"
            aria-label="Open navigation menu"
            onClick={onMenuClick}
            sx={{
              display: { xs: "inline-flex", md: "none" },
              color: "white",
            }}
          >
            <MenuIcon />
          </IconButton>
        )}

        <Box
          sx={{
            width: { xs: 42, sm: 46 },
            height: { xs: 42, sm: 46 },
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <MenuBookOutlinedIcon
            sx={{
              fontSize: { xs: 28, sm: 32 },
              color: "white",
            }}
          />
        </Box>

        <Typography
          variant="h6"
          component="h1"
          sx={{
            color: "white",
            fontSize: { xs: "1rem", sm: "1.15rem", md: "1.25rem" },
            fontWeight: 700,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          Library Management System
        </Typography>
      </Stack>
    </Box>
  );
};

export default TopBar;