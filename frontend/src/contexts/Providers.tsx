import { getTheme, ThemeMode } from "@/styles/theme";
import { ThemeProvider } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { BrowserRouter } from "react-router";
import { AuthProvider } from "./AuthContext";
import { Toast } from "@/components/toast";
import { AppRoutes } from "@/routes/AppRoutes";
import { ThemeContext } from "./ThemeContext";

export const Providers = () => {
  const queryClient = new QueryClient();

  const [mode, setMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem("theme");
    return (saved as ThemeMode) || "dark";
  });

  const theme = useMemo(() => getTheme(mode), [mode]);

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem("theme", mode);
  }, [mode]);

  return (
    <BrowserRouter>
      <ThemeContext.Provider value={{ mode, toggleTheme }}>
        <ThemeProvider theme={theme}>
          <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <Toast />
                <AppRoutes />
            </AuthProvider>
          </QueryClientProvider>
        </ThemeProvider>
      </ThemeContext.Provider>
    </BrowserRouter>
  );
};
