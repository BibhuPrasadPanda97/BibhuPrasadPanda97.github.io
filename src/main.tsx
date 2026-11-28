import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// To preview the backup design instead, swap the line above for:
// import App from "./backup/ShowcaseApp";
import "./theme.css";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
