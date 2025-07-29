import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserLayout from "./layouts/UserLayout";
import UserLandSearch from "./pages/UserLandSearch";
import Downloads from "./pages/Downloads";
import TransactionStatus from "./pages/TransactionStatus";
import { TransactionProvider } from "./context/TransactionContext"; // ✅ Import the provider
import PropertyListing from "./pages/PropertyListing";

function App() {
  return (
    <TransactionProvider> {/* ✅ Wrap the entire app */}
      <BrowserRouter>
        <Routes>
          <Route element={<UserLayout />}>
            <Route index element={<UserLandSearch />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/transaction-status" element={<TransactionStatus />} />
            <Route path="/property" element={<PropertyListing />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TransactionProvider>
  );
}

export default App;
