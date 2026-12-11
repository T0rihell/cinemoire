"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#BD6486",
    },
    background: {
      default: "#101014",
      paper: "#201C24",
    },
    text: {
      primary: "#F8F5F7",
      secondary: "#C0B5BF",
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: "Arial, Helvetica, sans-serif",
  },
});

export default theme;
