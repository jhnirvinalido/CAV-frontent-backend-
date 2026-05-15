import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import AdminLogin from "./AdminLogin.jsx";
import AdminDashboard from "./AdminDashboard.jsx";

function AdminApp() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return Boolean(localStorage.getItem("admin"));
  });

  return isAdminLoggedIn ? (
    <AdminDashboard />
  ) : (
    <AdminLogin onAdminLoginSuccess={() => setIsAdminLoggedIn(true)} />
  );
}

createRoot(document.getElementById("admin-root")).render(
  <React.StrictMode>
    <AdminApp />
  </React.StrictMode>
);