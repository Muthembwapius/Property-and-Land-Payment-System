import React, { useState, useEffect } from "react";
import { useTransaction } from "../context/TransactionContext";
import { useNotifications } from "../context/NotificationContext";
import { useFormContext } from "../context/FormContext";
import { toast, ToastContainer } from "react-toastify";
import { io } from "socket.io-client";
import "react-toastify/dist/ReactToastify.css";

// MUI imports
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Stack,
} from "@mui/material";

const socket = io("http://localhost:5000"); // ✅ Backend WebSocket URL

const PaymentForm = ({ parcelNumber }) => {
  const { formData, setFormData } = useFormContext();
  const { setTransaction } = useTransaction();
  const { addNotification } = useNotifications();

  const [status, setStatus] = React.useState("");
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [transactionId, setTransactionId] = React.useState(null);

  useEffect(() => {
    socket.on("connect", () => {
      console.log("🔌 Connected to WebSocket:", socket.id);
    });

    socket.on("paymentSuccess", (data) => {
      console.log("📡 Received WebSocket paymentSuccess:", data);
      if (data.transactionId === transactionId) {
        toast.success(`✅ Payment Confirmed! Receipt: ${data.receipt}`);
        setTransaction((prev) => ({
          ...prev,
          status: "Paid",
          receipt: data.receipt,
        }));
        setStatus("✅ Payment successful!");
        setIsProcessing(false);
      }
    });

    return () => {
      socket.off("connect");
      socket.off("paymentSuccess");
    };
  }, [transactionId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("📡 Processing payment...");
    setIsProcessing(true);

    try {
      const res = await fetch("http://localhost:5000/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          landId: parcelNumber,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Payment request failed");

      const txId = data.transactionId;
      setTransactionId(txId);

      // Show transaction ID as toast
      toast.info(`📋 Transaction ID: ${txId}`, {
        autoClose: false,
        position: "top-center",
      });
// ✅ Add notification to Notification Center
addNotification({
  id: Date.now(), // unique ID
  message: `Your Transaction ID is ${txId}`,
  type: "payment",
  read: false,
  timestamp: new Date().toISOString(),
});
addNotification({
  message: `Deposit of KES ${formData.amount} in Escrow Hold has been received.
  Check for update in Transaction Status as we process on your Request.              Thank you for trusting us.`,
  type: "success",
 timestamp: new Date().toISOString(),
});

      setTransaction({
        ...formData,
        transactionId: txId,
        status: data.status || "Under Review",
      });

      setStatus("📲 STK Push sent to your phone. Awaiting confirmation...");

      // ⏱ Polling fallback
      const interval = setInterval(async () => {
        try {
          const pollRes = await fetch(
            `http://localhost:5000/api/payment-status/${txId}`
          );
          const pollData = await pollRes.json();

          if (pollData.paymentStatus === "Paid") {
            clearInterval(interval);
            setTransaction((prev) => ({
              ...prev,
              status: "Paid",
              receipt: pollData.mpesaReceipt,
            }));
            setStatus("✅ Payment successful!");
            setIsProcessing(false);
          }
        } catch (pollErr) {
          console.error("Polling error:", pollErr.message);
        }
      }, 5000);
    } catch (err) {
      console.error("❌ Payment error:", err.message);
      setStatus(`❌ Error: ${err.message}`);
      setIsProcessing(false);
    }
  };

  return (
    <Paper
      elevation={3}
      sx={{
        p: 4,
        maxWidth: 500,
        mx: "auto",
        mt: 5,
        backgroundColor: "white",
        borderTop: "6px solid maroon",
      }}
    >
      <Typography
        variant="h5"
        align="center"
        gutterBottom
        sx={{ color: "green", fontWeight: "bold" }}
      >
        PROCEED TO PAYMENT
      </Typography>

      {/* Parcel Number */}
      <TextField
        label="Parcel Number"
        value={parcelNumber}
        fullWidth
        margin="normal"
        InputProps={{ readOnly: true }}
        sx={{ backgroundColor: "#f5f5f5" }}
      />

      {/* Form */}
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={isProcessing}
            fullWidth
          />
          <TextField
            label="ID Number"
            name="idNumber"
            value={formData.idNumber}
            onChange={handleChange}
            required
            disabled={isProcessing}
            fullWidth
          />
          <TextField
            label="Phone Number (M-Pesa)"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g. 2547XXXXXXXX"
            required
            disabled={isProcessing}
            fullWidth
          />
          <TextField
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={isProcessing}
            fullWidth
          />
          <TextField
            label="Amount (KES)"
            name="amount"
            type="number"
            value={formData.amount}
            onChange={handleChange}
            required
            disabled={isProcessing}
            fullWidth
          />

          {/* Submit button */}
          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundColor: isProcessing ? "#9e9e9e" : "maroon",
              "&:hover": { backgroundColor: "#800000" },
              color: "white",
              fontWeight: "bold",
            }}
            disabled={isProcessing}
          >
            {isProcessing ? "Processing..." : "Pay Now"}
          </Button>
        </Stack>
      </Box>

      {/* Status */}
      {status && (
        <Typography
          variant="body2"
          sx={{ mt: 2, textAlign: "center", color: "blue", fontWeight: 600 }}
        >
          {status}
        </Typography>
      )}

      <ToastContainer />
    </Paper>
  );
};

export default PaymentForm;
