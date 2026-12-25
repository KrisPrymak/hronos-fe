import { createContext } from "react";

interface ColorSchemeContextValue {
  isDark: boolean;
  toggleScheme: () => void;
}

export const ColorSchemeContext = createContext<ColorSchemeContextValue | null>(null);
