import {
  useEffect,
  useLayoutEffect,
  useState,
  type PropsWithChildren,
} from "react";

import { ConfigProvider, theme } from "antd";
import ruRU from "antd/locale/ru_RU";

import { ColorSchemeContext } from "./color-scheme";

type ColorScheme = "light" | "dark";

const storageKey = "hronos-color-scheme";
const darkSchemeQuery = "(prefers-color-scheme: dark)";

function readScheme(): ColorScheme | null {
  try {
    const saved = window.localStorage.getItem(storageKey);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

export function ColorSchemeProvider({ children }: PropsWithChildren) {
  const [scheme, setScheme] = useState(readScheme);
  const [systemIsDark, setSystemIsDark] = useState(
    () => window.matchMedia(darkSchemeQuery).matches,
  );
  const isDark = scheme === null ? systemIsDark : scheme === "dark";

  useEffect(() => {
    const query = window.matchMedia(darkSchemeQuery);
    const updateSystemScheme = () => setSystemIsDark(query.matches);
    query.addEventListener("change", updateSystemScheme);
    updateSystemScheme();
    return () => query.removeEventListener("change", updateSystemScheme);
  }, []);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleScheme = () => {
    const nextScheme = isDark ? "light" : "dark";
    setScheme(nextScheme);
    try {
      window.localStorage.setItem(storageKey, nextScheme);
    } catch {
      // The current page can still use the selected scheme.
    }
  };

  return (
    <ColorSchemeContext.Provider value={{ isDark, toggleScheme }}>
      <ConfigProvider
        locale={ruRU}
        theme={{
          algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        }}
      >
        {children}
      </ConfigProvider>
    </ColorSchemeContext.Provider>
  );
}
