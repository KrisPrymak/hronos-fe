import { StrictMode } from "react";

import { notification } from "antd";
import { createRoot } from "react-dom/client";

import "./styles/index.scss";
import "./styles/globals.css";
import App from "./App.tsx";
import { ColorSchemeProvider } from "./theme/color-scheme-provider";

// Глобальная конфигурация для notification (fallback)
notification.config({
  placement: "topLeft",
  duration: 4.5,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ColorSchemeProvider>
      <App />
    </ColorSchemeProvider>
  </StrictMode>
);
