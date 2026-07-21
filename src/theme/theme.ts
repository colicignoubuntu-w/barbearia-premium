import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#C9A227",
    },

    secondary: {
      main: "#FFFFFF",
    },

    background: {
      default: "#111111",
      paper: "#1B1B1B",
    },

    text: {
      primary: "#FFFFFF",
      secondary: "#BDBDBD",
    },
  },

  typography: {
    fontFamily: "Poppins, sans-serif",

    h1: {
      fontFamily: "Cinzel, serif",
      fontWeight: 700,
    },

    h2: {
      fontFamily: "Cinzel, serif",
      fontWeight: 700,
    },

    h3: {
      fontFamily: "Cinzel, serif",
      fontWeight: 600,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 30,
          padding: "12px 28px",
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#1B1B1B",
          border: "1px solid rgba(201,162,39,0.2)",
        },
      },
    },
  },
});

export default theme;