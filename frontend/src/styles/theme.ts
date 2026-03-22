import { createTheme } from "@mui/material/styles";

export type ThemeMode = "light" | "dark";

export const getTheme = (mode: ThemeMode) =>
  createTheme({
    palette: {
      mode,

      background: {
        default: mode === "dark" ? "#0b1220" : "#f7fbff",
        paper: mode === "dark" ? "#111827" : "#ffffff",
      },

      text: {
        primary: mode === "dark" ? "#ffffff" : "#0b1f3a",
        secondary: mode === "dark" ? "#a0aec0" : "#3a5a7a",
      },

      divider: mode === "dark" ? "#2d3748" : "#d6e6ff",

      primary: {
        main: mode === "dark" ? "#90caf9" : "#1976d2",
      },
    },
  });
