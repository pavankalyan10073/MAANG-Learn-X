import React from "react";
import ReactDOM from "react-dom/client";
import { Router } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router routeTree={routeTree} />
  </React.StrictMode>
);
