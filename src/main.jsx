import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// ÉTAPE 1 : enveloppe <App /> dans <BrowserRouter> (à importer depuis "react-router").
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
