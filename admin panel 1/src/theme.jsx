// src/theme.js
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#800000" },   // maroon (to match your frontend vibe)
    secondary: { main: "#1976d2" }, // blue accent
    background: { default: "#f7f7f9" },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: { styleOverrides: { root: { textTransform: "none", fontWeight: 600 } } },
    MuiPaper:  { styleOverrides: { root: { borderRadius: 12 } } },
  },
});

export default theme;
