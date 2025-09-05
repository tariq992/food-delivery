// src/components/ProtectedAdminRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const getLoggedInUser = () => {
  const userData = localStorage.getItem("authUser"); // FIXED here
  return userData ? JSON.parse(userData) : null;
};

const ProtectedAdminRoute = ({ children }) => {
  const user = getLoggedInUser();

  if (!user || user.role !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedAdminRoute;
