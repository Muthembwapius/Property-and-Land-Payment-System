import React, { useState } from "react";
import { mockProperties } from "../data/mockProperties";

// MUI imports
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActionArea,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

const PropertyListing = () => {
  const [locationFilter, setLocationFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Get unique locations for dropdown
  const uniqueLocations = [...new Set(mockProperties.map((p) => p.location))];

  // Filtering logic
  const filteredProperties = mockProperties.filter((p) => {
    return (
      (locationFilter ? p.location === locationFilter : true) &&
      (statusFilter ? p.status === statusFilter : true)
    );
  });

  return (
    <Box sx={{ maxWidth: "1200px", mx: "auto", p: 4, mt: 6 }}>
      {/* Title */}
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", color: "maroon" }}
      >
        🏠 Property Listings
      </Typography>

      {/* Filter Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 3,
          flexWrap: "wrap",
          mb: 3,
        }}
      >
        {/* Location Filter */}
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="location-filter-label">Filter by Location</InputLabel>
          <Select
            labelId="location-filter-label"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          >
            <MenuItem value="">All Locations</MenuItem>
            {uniqueLocations.map((loc) => (
              <MenuItem key={loc} value={loc}>
                {loc}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Status Filter */}
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="status-filter-label">Filter by Status</InputLabel>
          <Select
            labelId="status-filter-label"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="">All Status</MenuItem>
            <MenuItem value="For Sale">For Sale</MenuItem>
            <MenuItem value="For Rent">For Rent</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Property Cards */}
      <Grid container spacing={4} sx={{ mt: 3 }}>
        {filteredProperties.map((property) => (
          <Grid item xs={12} sm={6} md={4} key={property.parcelNumber}>
            <Card
              sx={{
                borderRadius: 2,
                boxShadow: 3,
                transition: "transform 0.2s",
                "&:hover": {
                  transform: "scale(1.03)",
                  boxShadow: 6,
                },
              }}
            >
              <CardActionArea>
                {/* Property Image */}
                <CardMedia
                  component="img"
                  height="200"
                  image={property.image}
                  alt={property.parcelNumber}
                />

                {/* Card Content */}
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: "bold", color: "navy" }}
                  >
                    {property.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "gray" }}>
                    {property.type} - {property.location}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1, color: "black" }}>
                    Parcel No:{" "}
                    <span style={{ fontWeight: "600" }}>
                      {property.parcelNumber}
                    </span>
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      mt: 1,
                      fontWeight: "500",
                      color: property.status === "For Sale" ? "green" : "blue",
                    }}
                  >
                    {property.status}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ mt: 1.5, color: "maroon", fontWeight: "bold" }}
                  >
                    KES {Number(property.price).toLocaleString()}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default PropertyListing;
