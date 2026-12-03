import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/styles.css";
import "./styles/belhard-theme.css";
import "./styles/motion.css";
import "./styles/hero-cycle.css";
import "./styles/ambient.css";
import "./styles/problem-stories.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
