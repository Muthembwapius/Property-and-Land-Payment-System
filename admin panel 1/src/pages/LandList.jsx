// admin panel 1/src/pages/LandList.jsx
import React from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

// Path from admin panel → frontend
import mockProperties from "../data/mockProperties";

const LandList = () => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Land List
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Parcel Number</TableCell>
              <TableCell>Owner</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Size</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockProperties.map((land) => (
              <TableRow key={land.id}>
                <TableCell>{land.parcelNumber}</TableCell>
                <TableCell>{land.owner}</TableCell>
                <TableCell>{land.location}</TableCell>
                <TableCell>{land.size}</TableCell>
                <TableCell>{land.price}</TableCell>
                <TableCell>{land.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default LandList;
