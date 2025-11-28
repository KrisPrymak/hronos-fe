import { StrictMode } from "react";

import { ConfigProvider, notification } from "antd";
import ruRU from "antd/locale/ru_RU";
import { createRoot } from "react-dom/client";

import "./styles/index.scss";
import "./styles/globals.css";
import App from "./App.tsx";

// Глобальная конфигурация для notification (fallback)
notification.config({
  placement: "topLeft",
  duration: 4.5,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConfigProvider locale={ruRU}>
    <App />
    </ConfigProvider>
  </StrictMode>
);
