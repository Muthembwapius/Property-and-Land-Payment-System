import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserLayout from "./layouts/UserLayout";
import UserLandSearch from "./pages/UserLandSearch";
import Downloads from "./pages/Downloads";
import TransactionStatus from "./pages/TransactionStatus";
import { TransactionProvider } from "./context/TransactionContext"; 
import PropertyListing from "./pages/PropertyListing";

// ✅ Import new pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import NotificationsPage from "./pages/NotificationsPage"; // ✅ added
import { NotificationProvider } from "./context/NotificationContext"; // ✅ wrap with provider

function App() {
  return (
    <TransactionProvider>
      <NotificationProvider>   {/* ✅ Notifications available everywhere */}
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* User Layout Routes */}
            <Route element={<UserLayout />}>
              <Route index element={<UserLandSearch />} />
              <Route path="/downloads" element={<Downloads />} />
              <Route path="/transaction-status" element={<TransactionStatus />} />
              <Route path="/property" element={<PropertyListing />} />
              <Route path="/home" element={<Home />} />
              <Route path="/pay-with-escrow" element={<UserLandSearch />} />
              <Route path="/notifications" element={<NotificationsPage />} />

            
              {/* 🔒 Protected Route */}
              <Route
                path="/pay-with-escrow"
                element={
                  <ProtectedRoute>
                    <UserLandSearch />
                  </ProtectedRoute>
                }
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </NotificationProvider>
    </TransactionProvider>
  );
}

export default App;
