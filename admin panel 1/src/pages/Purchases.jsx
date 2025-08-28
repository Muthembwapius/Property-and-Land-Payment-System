// src/pages/Purchases.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Select,
  MenuItem,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";

const Purchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusChanges, setStatusChanges] = useState({});

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/purchases");
        setPurchases(res.data);
        console.log("✅ Fetched purchases:", res.data);
      } catch (err) {
        console.error("❌ Error fetching purchases:", err.message);
        setError("⚠️ Could not load purchases. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchPurchases();
  }, []);

  const handleStatusChange = (id, newStatus) => {
    setStatusChanges((prev) => ({
      ...prev,
      [id]: newStatus,
    }));
  };

  const updateStatus = async (id) => {
    const newStatus = statusChanges[id];
    if (!newStatus) return;

    try {
      console.log("Sending status update for:", id, "new status:", newStatus);
      await axios.patch(`http://localhost:5000/api/purchases/${id}/status`, {
        status: newStatus,
      });

      setPurchases((prev) =>
        prev.map((p) => (p._id === id ? { ...p, paymentStatus: newStatus } : p))
      );
      alert("✅ Status updated");
    } catch (err) {
      console.error("❌ Error updating status:", err.message);
      alert("❌ Failed to update status");
    }
  };

  const resendReceipt = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/purchases/${id}/resend-receipt`);
      alert("📧 Receipt resent successfully");
    } catch (err) {
      console.error("❌ Failed to resend receipt:", err.message);
      alert("❌ Could not resend receipt");
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        All Purchases
      </Typography>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
          <CircularProgress />
        </Box>
      )}
      {error && <Alert severity="error">{error}</Alert>}

      {!loading && purchases.length === 0 && (
        <Alert severity="info">No purchases found.</Alert>
      )}

      {!loading && purchases.length > 0 && (
        <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell><b>Parcel Number</b></TableCell>
                <TableCell><b>Full Name</b></TableCell>
                <TableCell><b>ID Number</b></TableCell>
                <TableCell><b>Email</b></TableCell>
                <TableCell><b>Phone</b></TableCell>
                <TableCell><b>Amount (KES)</b></TableCell>
                <TableCell><b>Status</b></TableCell>
                <TableCell><b>Transaction ID</b></TableCell>
                <TableCell><b>Date</b></TableCell>
                <TableCell><b>Actions</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {purchases.map((p) => (
                <TableRow key={p._id} hover>
                  <TableCell>{p.landId || "—"}</TableCell>
                  <TableCell>{p.fullName}</TableCell>
                  <TableCell>{p.nationalId}</TableCell>
                  <TableCell>{p.email || "—"}</TableCell>
                  <TableCell>{p.phoneNumber}</TableCell>
                  <TableCell>{p.amount?.toLocaleString() || "—"}</TableCell>

                  <TableCell>
                    <Select
                      value={statusChanges[p._id] || p.paymentStatus}
                      onChange={(e) => handleStatusChange(p._id, e.target.value)}
                      size="small"
                      sx={{ minWidth: 140 }}
                    >
                      <MenuItem value="Under Review">Under Review</MenuItem>
                      <MenuItem value="Reviewed">Reviewed</MenuItem>
                      <MenuItem value="Complete">Complete</MenuItem>
                      <MenuItem value="Rejected">Rejected</MenuItem>
                    </Select>
                  </TableCell>

                  <TableCell sx={{ fontSize: "0.8rem", wordBreak: "break-word" }}>
                    {p._id}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.8rem" }}>
                    {new Date(p.createdAt).toLocaleDateString()} <br />
                    <Typography variant="caption" color="text.secondary">
                      {new Date(p.createdAt).toLocaleTimeString()}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                      <Button
                        variant="contained"
                        color="primary"
                        size="small"
                        onClick={() => updateStatus(p._id)}
                      >
                        Update
                      </Button>
                      {p.paymentStatus === "Complete" && (
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          onClick={() => resendReceipt(p._id)}
                        >
                          Send Receipt Again
                        </Button>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default Purchases;
