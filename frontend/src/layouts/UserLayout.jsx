import React, { useState } from "react";
import { Outlet, Link as RouterLink, useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import Avatar from "@mui/material/Avatar";
import Badge from "@mui/material/Badge";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNotifications } from "../context/NotificationContext"; // ✅ import context

const drawerWidth = 240;

const UserLayout = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { notifications } = useNotifications(); // ✅ get notifications from context
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar Drawer */}
      <Drawer
        variant="temporary"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        sx={{
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            bgcolor: "#f5f5f5",
          },
        }}
      >
        {/* User Profile Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 3,
          }}
        >
          <Avatar
            sx={{ width: 64, height: 64, mb: 1 }}
            src="/static/images/avatar/1.jpg" // Replace with user image URL later
          />
          <Typography variant="subtitle1" fontWeight="bold">
            {token ? "user" : "Guest"}
          </Typography>
        </Box>

        <Divider />

        {/* Sidebar Links */}
        <Box sx={{ overflow: "auto" }}>
          <List>
            <ListItem
              button
              component={RouterLink}
              to="/home"
              onClick={() => setSidebarOpen(false)}
            >
              <ListItemIcon>
                <HomeIcon />
              </ListItemIcon>
              <ListItemText primary="Home" />
            </ListItem>

            {/* ✅ Notifications with badge */}
            <ListItem
              button
              component={RouterLink}
              to="/notifications"
              onClick={() => setSidebarOpen(false)}
            >
              <ListItemIcon>
                <Badge badgeContent={unreadCount} color="error">
                  <NotificationsIcon />
                </Badge>
              </ListItemIcon>
              <ListItemText primary="Notifications" />
            </ListItem>

            <ListItem button onClick={() => setSidebarOpen(false)}>
              <ListItemIcon>
                <SettingsIcon />
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItem>

            {token && (
              <ListItem
                button
                onClick={() => {
                  setSidebarOpen(false);
                  handleLogout();
                }}
              >
                <ListItemIcon>
                  <LogoutIcon />
                </ListItemIcon>
                <ListItemText primary="Logout" />
              </ListItem>
            )}
          </List>
        </Box>
      </Drawer>

      {/* Main Content with Top AppBar */}
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="sticky" color="primary" elevation={0}>
          <Toolbar>
            {/* Sidebar Toggle Button */}
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setSidebarOpen(true)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>

            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
              M-KEJA
            </Typography>

            {/* Main Nav */}
            <Stack direction="row" spacing={2} sx={{ mr: 2 }}>
              <Button color="inherit" component={RouterLink} to="/home">
                Home
              </Button>
              <Button color="inherit" component={RouterLink} to="/property">
                Property Listing
              </Button>
              <Button color="inherit" component={RouterLink} to="/pay-with-escrow">
                Pay with Escrow
              </Button>
              <Button color="inherit" component={RouterLink} to="/downloads">
                Downloads
              </Button>
              <Button color="inherit" component={RouterLink} to="/transaction-status">
                Transaction Status
              </Button>
            </Stack>

            {/* ✅ Notifications Button in Topbar with badge */}
            <IconButton color="inherit" component={RouterLink} to="/notifications">
              <Badge badgeContent={unreadCount} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>

            {/* Auth actions */}
            <Stack direction="row" spacing={1}>
              {!token ? (
                <>
                  <Button
                    variant="outlined"
                    color="inherit"
                    component={RouterLink}
                    to="/login"
                  >
                    Login
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    component={RouterLink}
                    to="/signup"
                  >
                    Sign Up
                  </Button>
                </>
              ) : (
                <Button variant="outlined" color="inherit" onClick={handleLogout}>
                  Logout
                </Button>
              )}
            </Stack>
          </Toolbar>
        </AppBar>

        {/* Page Content */}
        <Container sx={{ py: 4 }}>
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
};

export default UserLayout;
