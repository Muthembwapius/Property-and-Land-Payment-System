// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    // 🔒 If not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }

  return children; // ✅ Allow access
};

export default ProtectedRoute;
