import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  TextField,
  Typography,
} from "@mui/material";
import PaymentForm from "../components/PaymentForm";
import { mockProperties } from "../data/mockProperties";

const UserLandSearch = () => {
  const [parcelNumber, setParcelNumber] = useState("");
  const [land, setLand] = useState(null);
  const [showPayment, setShowPayment] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const foundLand = mockProperties.find(
      (p) => p.parcelNumber === parcelNumber
    );
    setLand(foundLand || null);
    setShowPayment(false);
  };

  return (
    <Box sx={{ p: 4, maxWidth: "1000px", mx: "auto" }}>
      {/* Heading */}
      <Typography
        variant="h4"
        gutterBottom
        fontWeight="bold"
        sx={{ color: "maroon" }}
      >
        Search Property Number
      </Typography>

      {/* Search Form */}
      <Box
        component="form"
        onSubmit={handleSearch}
        sx={{ display: "flex", gap: 2, mb: 4 }}
      >
        <TextField
          label="Enter Parcel Number"
          variant="outlined"
          fullWidth
          value={parcelNumber}
          onChange={(e) => setParcelNumber(e.target.value)}
        />
        <Button
          type="submit"
          variant="contained"
          sx={{ bgcolor: "maroon", "&:hover": { bgcolor: "#800000" } }}
        >
          Search
        </Button>
      </Box>

      {/* Result */}
      {land ? (
        <Card sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, p: 2, gap: 2 }}>
          {/* Property Image */}
          <CardMedia
            component="img"
            sx={{ width: { xs: "100%", md: "50%" }, borderRadius: 2 }}
            image={land.image}
            alt={land.name}
          />

          {/* Property Details */}
          <CardContent sx={{ flex: 1, color: "maroon" }}>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              {land.name}
            </Typography>
            <Typography><strong>Type:</strong> {land.type}</Typography>
            <Typography><strong>Location:</strong> {land.location}</Typography>
            <Typography><strong>Size:</strong> {land.size}</Typography>
            <Typography><strong>Price:</strong> KES {land.price}</Typography>
            <Typography><strong>Owner:</strong> {land.owner}</Typography>

            {/* Pay Button */}
            {!showPayment && (
              <Box sx={{ mt: 3 }}>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    bgcolor: "maroon",
                    "&:hover": { bgcolor: "#800000" },
                    color: "white",
                    fontWeight: "bold",
                    borderRadius: 2,
                    py: 1.5,
                  }}
                  onClick={() => setShowPayment(true)}
                >
                  Pay with Escrow
                </Button>
              </Box>
            )}

            {/* Payment Form */}
            {showPayment && (
              <Box sx={{ mt: 3 }}>
                <PaymentForm parcelNumber={land.parcelNumber} />
              </Box>
            )}
          </CardContent>
        </Card>
      ) : (
        parcelNumber && (
          <Typography color="error" variant="body1">
            No land found with that parcel number.
          </Typography>
        )
      )}
    </Box>
  );
};

export default UserLandSearch;
