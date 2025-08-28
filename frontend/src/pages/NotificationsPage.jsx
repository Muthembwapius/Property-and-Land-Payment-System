import React from "react";
import { useNotifications } from "../context/NotificationContext";
import { Box, Typography, List, ListItem, ListItemText, Paper } from "@mui/material";

const NotificationsPage = () => {
  const { notifications, clearNotifications } = useNotifications();

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Notifications
      </Typography>

      {notifications.length === 0 ? (
        <Typography>No new notifications.</Typography>
      ) : (
        <Paper sx={{ mt: 2 }}>
          <List>
            {notifications.map((note, index) => (
              <ListItem key={index} divider>
                <ListItemText
                  primary={note.message}
                  secondary={note.timestamp}
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}

      {/* Optionally clear */}
      {notifications.length > 0 && (
        <Typography
          onClick={clearNotifications}
          sx={{ mt: 2, color: "red", cursor: "pointer" }}
        >
          Clear all
        </Typography>
      )}
    </Box>
  );
};

export default NotificationsPage;
