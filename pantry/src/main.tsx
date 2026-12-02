import React from "react";
import { createRoot } from "react-dom/client";
import { ConvexReactClient } from "convex/react";
import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { api } from "../convex/_generated/api";
import { App } from "./App.tsx";
import "./styles.css";

const convexUrl = import.meta.env.VITE_CONVEX_URL;
if (!convexUrl) throw new Error("VITE_CONVEX_URL is not set");

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ConvexAuthProvider
      client={new ConvexReactClient(convexUrl)}
      api={{ refreshSession: api.auth.refreshSession, signOut: api.auth.signOut, isAuthenticated: api.auth.isAuthenticated }}
    >
      <App />
    </ConvexAuthProvider>
  </React.StrictMode>,
);
