import React from "react";
import ReactDOM from "react-dom/client";
import { StartClient } from "@tanstack/react-start-client";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <StartClient />
  </React.StrictMode>
);
