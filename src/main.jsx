import { createContext, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router";
import Router from "./routes/Router.jsx";
import StateProvider from "./provider/AuthProvider.jsx";
import AuthProvider from "./provider/AuthProvider.jsx";

export const UserContext = createContext();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Router></Router>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
