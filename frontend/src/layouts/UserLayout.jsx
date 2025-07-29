import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";

const UserLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Top Navigation Bar */}
      <header className="bg-gray-800 text-white p-4 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h2 className="text-xl font-bold">BuyRent Kenya</h2>
          <nav className="flex space-x-8">
            <Link to="/" className="hover:text-yellow-400">Dashboard</Link>
            <Link to="/property" className="hover:text-yellow-400">Property Listing</Link>
            <Link to="/downloads" className="hover:text-yellow-400">Downloads</Link>
            <Link to="/transaction-status" className="hover:text-yellow-400">Transaction Status</Link>
          </nav>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default UserLayout;
