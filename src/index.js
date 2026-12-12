// =====================================================================
// index.js  —  Where React STARTS
// ---------------------------------------------------------------------
// public/index.html has an empty <div id="root"></div>.
// This file draws the <App /> component inside that div.
// =====================================================================

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
