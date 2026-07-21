import { useState } from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

/**
 * MainLayout structures the authenticated dashboard area.
 *
 * It contains the sidebar navigation, top header, and main content area.
 * Nested routes are rendered inside <Outlet />.
 */
const MainLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleOpenMobileSidebar = () => {
    setMobileOpen(true);
  };

  const handleCloseMobileSidebar = () => {
    setMobileOpen(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100dvh",
        bgcolor: "#f3f4f6",
      }}
    >
      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={handleCloseMobileSidebar}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <TopBar
          showMenuButton
          onMenuClick={handleOpenMobileSidebar}
        />

        {/* Main page content rendered from nested routes. */}
        <Box
          sx={{
            flexGrow: 1,
            p: { xs: 2, sm: 3 },
            overflowX: "hidden",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;