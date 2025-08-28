import React, { useState } from "react";
import { Box, Typography, Button, Paper } from "@mui/material";
import HomeEscrowSection from "./HomeEscrowSection";
import OurSolutionSection from "./OurSolutionSection";
import { useFormContext } from "../context/FormContext";

const Home = () => {
  const { formData } = useFormContext();
  return (
    <Box sx={{ p: 4 }}>
      {/* Hero Section */}
      <Paper
        elevation={3}
        sx={{
          p: 6,
          textAlign: "center",
          borderRadius: 3,
          background: "linear-gradient(135deg, #f5f5f5, #ffffff)",
        }}
      >
        <Typography
          variant="h3"
          gutterBottom
          sx={{ fontWeight: "bold", color: "maroon" }}
        >
          Welcome to M-KEJA PROPERTY
        </Typography>
        <Typography variant="h6" sx={{ mb: 3 }}>
          Transact with Confidence when Buying and Selling Property
        </Typography>

       <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
    }}
  >
    {/* Escrow Hold positioned left */}
    <Box sx={{ position: "absolute", left: 0 }}>
      <Paper
        elevation={2}
        sx={{
          px: 3,
          py: 1,
          bgcolor: "#e3f2fd",
          border: "1px solid #90caf9",
          borderRadius: "12px",
          minWidth: "150px",
        }}
      >
        <Typography
          variant="subtitle2"
          sx={{ fontWeight: "bold", color: "primary.main" }}
        >
          Escrow Hold
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          KES {formData.amount || 0}
        </Typography>
      </Paper>
      
    </Box>

    {/* Centered Button */}
    <Button
      variant="contained"
      color="primary"
      size="large"
      href="/pay-with-escrow"
    >
      🔍 Search Property
    </Button>
  </Box>
</Paper>

      {/* Escrow Section */}
      <HomeEscrowSection />

      {/* Our Solution Section */}
      <OurSolutionSection />
    </Box>
  );
};

export default Home;
