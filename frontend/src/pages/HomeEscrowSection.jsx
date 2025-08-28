import React from "react";
import { Box, Typography, Stepper, Step, StepLabel, Paper, Button } from "@mui/material";

const steps = [
  "Payment Initiated",
  "Funds Held in Escrow",
  "Under Review",
  "Released to Seller",
];

const HomeEscrowSection = () => {
  return (
    <Box sx={{ mt: 5, px: 3 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        {/* Escrow Badge */}
        <Typography
          variant="h6"
          sx={{ mb: 2, display: "flex", alignItems: "center", color: "success.main" }}
        >
          🛡️ Secured by Escrow
        </Typography>

        {/* Title */}
        <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold", color: "maroon" }}>
          How Escrow Works
        </Typography>

        {/* Stepper */}
        <Stepper activeStep={1} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Info */}
        <Typography variant="body1" sx={{ mt: 3 }}>
          Your payments are first held in <strong>Escrow</strong>. 
          Funds are only released to the seller once the transaction 
          is verified and marked as <em>Complete</em>. 
        </Typography>

        {/* Button to Check Transaction */}
        <Button
          variant="contained"
          color="primary"
          sx={{ mt: 3 }}
          href="/transaction-status"
        >
          🧾 Check My Transaction
        </Button>
      </Paper>
    </Box>
  );
};

export default HomeEscrowSection;
