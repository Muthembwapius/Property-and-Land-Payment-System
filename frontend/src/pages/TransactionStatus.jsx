import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";

const TransactionStatus = () => {
  const [transactionId, setTransactionId] = useState("");
  const [transaction, setTransaction] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheckStatus = async (e) => {
    e.preventDefault();
    setError("");
    setTransaction(null);
    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:5000/api/payment-status/${transactionId}`
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Transaction not found.");
      } else {
        setTransaction(data);
      }
    } catch (err) {
      setError("❌ Error checking transaction. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 600,
        mx: "auto",
        mt: 6,
        px: 3,
      }}
    >
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography
          variant="h5"
          align="center"
          sx={{ mb: 3, fontWeight: "bold", color: "maroon" }}
        >
          🧾 Check Transaction Status
        </Typography>

        <form onSubmit={handleCheckStatus}>
          <TextField
            label="Enter Transaction ID"
            variant="outlined"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
            fullWidth
            required
            sx={{ mb: 3 }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            sx={{ py: 1.5, fontWeight: "bold" }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Check Status"}
          </Button>
        </form>

        {transaction && (
          <Paper
            elevation={2}
            sx={{ mt: 4, p: 3, bgcolor: "green.50", borderRadius: 2 }}
          >
            <Typography variant="h6" sx={{ mb: 2, color: "green" }}>
              ✅ Transaction Found
            </Typography>

            <List dense>
              <ListItem>
                <ListItemText
                  primary="Transaction ID"
                  secondary={transaction.transactionId || transaction._id}
                />
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText primary="Name" secondary={transaction.fullName || "—"} />
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText primary="ID Number" secondary={transaction.nationalId || "—"} />
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText primary="Phone" secondary={transaction.phoneNumber || "—"} />
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText primary="Email" secondary={transaction.email || "—"} />
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText primary="Property ID" secondary={transaction.landId || "—"} />
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText
                  primary="Amount"
                  secondary={`KES ${transaction.amount?.toLocaleString() || "—"}`}
                />
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText primary="Status" secondary={transaction.paymentStatus || "—"} />
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText
                  primary="M-Pesa Receipt"
                  secondary={transaction.mpesaReceipt || "Pending"}
                />
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText
                  primary="Date"
                  secondary={
                    transaction.createdAt
                      ? new Date(transaction.createdAt).toLocaleString()
                      : "—"
                  }
                />
              </ListItem>
            </List>

            <Button
              href={`http://localhost:5000/api/purchases/${transaction.transactionId}/receipt`}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              color="primary"
              fullWidth
              sx={{ mt: 3 }}
            >
              📥 Download Receipt
            </Button>
          </Paper>
        )}

        {error && (
          <Paper
            elevation={1}
            sx={{
              mt: 3,
              p: 2,
              bgcolor: "#fdecea",
              color: "#b71c1c",
              border: "1px solid #f5c6cb",
              borderRadius: 2,
            }}
          >
            {error}
          </Paper>
        )}
      </Paper>
    </Box>
  );
};

export default TransactionStatus;
