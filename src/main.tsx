import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PreferenciasProvider } from "@/hooks/use_preferencias";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PreferenciasProvider>
      <App />
    </PreferenciasProvider>
  </StrictMode>,
);
