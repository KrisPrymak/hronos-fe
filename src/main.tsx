import { StrictMode } from "react";

import { ConfigProvider } from "antd";
import { createRoot } from "react-dom/client";
import ruRU from "antd/locale/ru_RU";

import "./styles/index.scss";
import "./styles/globals.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConfigProvider locale={ruRU}>
      <App />
    </ConfigProvider>
  </StrictMode>
);
