import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-14">
        
        {/* Brand / Logo */}
        <div className="text-xl font-bold">
          <Link to="/">BuyRent Kenya</Link>
        </div>

        {/* Navigation Links */}
        <div className="space-x-6 hidden md:flex">
          <Link to="/" className="hover:text-yellow-300">Dashboard</Link>
          <Link to="/property" className="hover:text-yellow-300">Property Listing</Link>
          <Link to="/downloads" className="hover:text-yellow-300">Downloads</Link>
          <Link to="/transaction-status" className="hover:text-yellow-300">Transaction Status</Link>
        </div>

        {/* Auth Buttons */}
        <div className="space-x-3">
          <Link 
            to="/login" 
            className="px-4 py-1 bg-white text-blue-700 font-semibold rounded hover:bg-gray-200"
          >
            Login
          </Link>
          <Link 
            to="/signup" 
            className="px-4 py-1 bg-yellow-400 text-blue-900 font-semibold rounded hover:bg-yellow-300"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
