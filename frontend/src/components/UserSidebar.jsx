import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  Typography,
  Box,
  Badge,
  ListItemIcon,
} from "@mui/material";
import { Link } from "react-router-dom";
import NotificationsIcon from "@mui/icons-material/Notifications"; // ✅ added icon
import { useNotifications } from "../context/NotificationContext"; // ✅ import context

const drawerWidth = 240;

const UserSidebar = ({ user }) => {
  const { notifications } = useNotifications(); // ✅ get notifications
  const unreadCount = notifications.length; // ✅ count

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          bgcolor: "#800000", // Maroon background
          color: "white",
        },
      }}
    >
      {/* User Info */}
      <Box sx={{ p: 2, textAlign: "center", borderBottom: "1px solid #a05252" }}>
        <Typography variant="h6" fontWeight="bold">
          {user?.fullName || "Guest"}
        </Typography>
      </Box>

      {/* Navigation Links */}
      <List>
        <ListItem button component={Link} to="/">
          <ListItemText primary="Home" />
        </ListItem>

        <ListItem button component={Link} to="/search-land">
          <ListItemText primary="Search Land" />
        </ListItem>

        {/* ✅ Notifications with Icon + Badge */}
        <ListItem button component={Link} to="/notifications">
          <ListItemIcon sx={{ color: "white" }}>
            <Badge
              color="error"
              badgeContent={unreadCount}
              invisible={unreadCount === 0}
            >
              <NotificationsIcon />
            </Badge>
          </ListItemIcon>
          <ListItemText
            primary={
              unreadCount > 0
                ? `Notifications (${unreadCount})`
                : "Notifications"
            }
          />
        </ListItem>

        <ListItem button component={Link} to="/settings">
          <ListItemText primary="Settings" />
        </ListItem>
      </List>
    </Drawer>
  );
};

export default UserSidebar;
