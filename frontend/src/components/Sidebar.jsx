import { useCallback, useMemo } from "react";
import {
  Box,
  Button,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AddBoxIcon from "@mui/icons-material/AddBox";
import PeopleIcon from "@mui/icons-material/People";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import LogoutIcon from "@mui/icons-material/Logout";
import { NavLink, useNavigate } from "react-router-dom";

const DRAWER_WIDTH = 240;

// Confirm this URL with your Django urls.py before deployment.
const LOGOUT_URL = "https://127.0.0.1:8000/api/accounts/logout/";

const Sidebar = ({ mobileOpen = false, onMobileClose = () => {} }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const menuItems = useMemo(
    () => [
      {
        text: "Dashboard",
        path: "/",
        icon: <DashboardIcon />,
      },
      {
        text: "Add Book",
        path: "/add-book",
        icon: <AddBoxIcon />,
      },
      {
        text: "Student List",
        path: "/student-list",
        icon: <PeopleIcon />,
      },
      {
        text: "Add Student",
        path: "/add-student",
        icon: <PersonAddIcon />,
      },
      {
        text: "Issue Book",
        path: "/issue-book",
        icon: <AssignmentTurnedInIcon />,
      },
      {
        text: "Assign Books",
        path: "/assign-books",
        icon: <LibraryBooksIcon />,
      },
    ],
    []
  );

  const clearAuthData = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("full_name");
  };

  const handleLogout = useCallback(async () => {
    const refreshToken = localStorage.getItem("refresh_token");
    const accessToken = localStorage.getItem("access_token");

    try {
      if (refreshToken && accessToken) {
        // The backend blacklists the refresh token so it cannot be reused.
        await fetch(LOGOUT_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            refresh_token: refreshToken,
          }),
        });
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      // Always clear local auth data so the user is logged out on the frontend.
      clearAuthData();
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const handleMenuClick = () => {
    if (isMobile) {
      onMobileClose();
    }
  };

  const drawerContent = (
    <Stack sx={{ height: "100%" }}>
      <Box>
        <Toolbar />

        <Box sx={{ px: 2, pb: 2 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: "white",
              lineHeight: 1.2,
            }}
          >
            Library Admin
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "rgba(255,255,255,0.65)",
              mt: 0.5,
            }}
          >
            Management Panel
          </Typography>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.12)" }} />

        <List sx={{ px: 1.5, py: 2 }}>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.text}
              component={NavLink}
              to={item.path}
              end={item.path === "/"}
              onClick={handleMenuClick}
              sx={{
                color: "rgba(255,255,255,0.82)",
                borderRadius: 2,
                mb: 0.5,
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.08)",
                },
                "&.active": {
                  color: "white",
                  backgroundColor: "#1A4D8F",
                  "& .MuiListItemIcon-root": {
                    color: "white",
                  },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: "rgba(255,255,255,0.72)",
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: 14,
                  fontWeight: 600,
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Box>

      <Box sx={{ mt: "auto", p: 2 }}>
        <Button
          variant="contained"
          color="error"
          fullWidth
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{
            py: 1,
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 700,
          }}
        >
          Logout
        </Button>
      </Box>
    </Stack>
  );

  return (
    <>
      {/* Mobile drawer: controlled by parent AppBar/menu button. */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            backgroundColor: "#1e1e2f",
            color: "white",
            boxSizing: "border-box",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop drawer: always visible on medium and larger screens. */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          width: DRAWER_WIDTH,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            backgroundColor: "#1e1e2f",
            color: "white",
            boxSizing: "border-box",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;