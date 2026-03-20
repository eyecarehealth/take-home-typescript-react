import { createContext, useContext } from "react";

type ThemeContextType = {
  mode: "light" | "dark";
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType>({
  mode: "dark", 
  toggleTheme: () => {}
});

export const useThemeContext = () => {
  return useContext(ThemeContext)
};