import React from "react";
import { Box, Typography, Grid, Paper } from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import PublicIcon from "@mui/icons-material/Public";

const OurSolutionSection = () => {
  return (
    <Box sx={{ mt: 5, px: 3 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        {/* Title */}
        <Typography
          variant="h5"
          gutterBottom
          sx={{ fontWeight: "bold", color: "primary.main" }}
        >
          Our Solution
        </Typography>

        <Typography variant="body1" sx={{ mb: 4 }}>
          We hold a buyer's payment in trust until the seller completes delivery successfully. 
          If something goes wrong, we help the buyer and seller solve the issue amicably.
        </Typography>

        {/* Two Columns for Buyer & Seller */}
        <Grid container spacing={4}>
          {/* Buyer Protection */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: "flex", alignItems: "flex-start" }}>
              <EmojiEventsIcon sx={{ fontSize: 40, color: "primary.main", mr: 2 }} />
              <Box>
                <Typography variant="h6" sx={{ color: "green", fontWeight: "bold" }}>
                  Buyer Protection
                </Typography>
                <Typography variant="body2">
                  Buy with confidence from anyone, anywhere, knowing that you will get 
                  your money back if something goes wrong.
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Seller Protection */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: "flex", alignItems: "flex-start" }}>
              <PublicIcon sx={{ fontSize: 40, color: "primary.main", mr: 2 }} />
              <Box>
                <Typography variant="h6" sx={{ color: "green", fontWeight: "bold" }}>
                  Seller Protection
                </Typography>
                <Typography variant="body2">
                  Sell more online with confidence, knowing that escrow dispute resolution 
                  protects you against fraudulent buyer complaints.
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default OurSolutionSection;
