import { useContext } from "react";

import { Button } from "antd";
import { Moon } from "lucide-react";

import { ColorSchemeContext } from "../theme/color-scheme";

export function ThemeToggle({ iconOnly = false }: { iconOnly?: boolean }) {
  const scheme = useContext(ColorSchemeContext);
  if (!scheme) return null;

  return (
    <Button
      variant="text"
      color={scheme.isDark ? "primary" : "default"}
      icon={<Moon size={16} aria-hidden="true" />}
      aria-label="Тёмная тема"
      aria-pressed={scheme.isDark}
      title={iconOnly ? "Тёмная тема" : undefined}
      onClick={scheme.toggleScheme}
    >
      {iconOnly ? null : "Тёмная тема"}
    </Button>
  );
}
