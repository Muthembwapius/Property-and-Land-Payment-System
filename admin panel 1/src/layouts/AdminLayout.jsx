// src/layouts/AdminLayout.jsx
import React, { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  AppBar,
  Typography,
  CssBaseline,
  IconButton,
  ThemeProvider,
  createTheme,
  Button,
  Divider,
} from "@mui/material";

// Icons
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ListAltIcon from "@mui/icons-material/ListAlt";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import PeopleIcon from "@mui/icons-material/People";
import LogoutIcon from "@mui/icons-material/Logout";

const drawerWidth = 240;
const collapsedWidth = 70;

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { text: "Dashboard", path: "/", icon: <DashboardIcon /> },
    { text: "Land List", path: "/landlist", icon: <ListAltIcon /> },
    { text: "Purchases", path: "/purchases", icon: <ShoppingCartIcon /> },
    { text: "Notifications", path: "/notifications", icon: <NotificationsIcon /> },
    { text: "Settings", path: "/settings", icon: <SettingsIcon /> },
    { text: "Users", path: "/users", icon: <PeopleIcon /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated"); // clear login
    navigate("/login");
  };

  const theme = createTheme({
    palette: {
      primary: { main: "#1a73e8" },
      background: { default: "#f9fafb" },
    },
    typography: { fontFamily: "Inter, Arial, sans-serif" },
  });

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: "flex" }}>
        <CssBaseline />

        {/* Top AppBar */}
        <AppBar
          position="fixed"
          color="primary"
          sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setCollapsed(!collapsed)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap>
              Admin Panel
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Sidebar Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            width: collapsed ? collapsedWidth : drawerWidth,
            flexShrink: 0,
            whiteSpace: "nowrap",
            transition: "width 0.3s ease",
            [`& .MuiDrawer-paper`]: {
              width: collapsed ? collapsedWidth : drawerWidth,
              boxSizing: "border-box",
              transition: "width 0.3s ease",
              overflowX: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            },
          }}
        >
          <Box>
            <Toolbar />
            <List>
              {menuItems.map((item) => (
                <ListItem
                  button
                  key={item.text}
                  component={Link}
                  to={item.path}
                  selected={location.pathname === item.path}
                  sx={{
                    justifyContent: collapsed ? "center" : "flex-start",
                    px: 2,
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: collapsed ? 0 : 2,
                      justifyContent: "center",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  {!collapsed && <ListItemText primary={item.text} />}
                </ListItem>
              ))}
            </List>
          </Box>

          {/* Logout Button at the bottom */}
          <Box sx={{ p: 2 }}>
            <Divider />
            <Button
              fullWidth
              variant="outlined"
              color="error"
              startIcon={!collapsed && <LogoutIcon />}
              onClick={handleLogout}
              sx={{ justifyContent: collapsed ? "center" : "flex-start" }}
            >
              {!collapsed && "Logout"}
            </Button>
          </Box>
        </Drawer>

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            bgcolor: "background.default",
            p: 3,
            transition: "margin 0.3s ease",
          }}
        >
          <Toolbar />
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default AdminLayout;
