import React from "react";
import { Link } from "react-router-dom";

function DoctorNavbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
      {/* Left side */}
      <div className="text-xl font-bold text-black">
        <Link to="/doctor">DoctorDashboard</Link>
      </div>

      {/* Middle navigation */}
      <div className="flex space-x-6">
        <Link to="/doctor/dashboard" className="text-black hover:text-blue-500">
          Dashboard
        </Link>
        <Link to="/doctor/aprequest" className="text-black hover:text-blue-500">
          ApRequest
        </Link>
        <Link to="/doctor/shifts" className="text-black hover:text-blue-500">
          Shifts
        </Link>
      </div>

      {/* Right side */}
      <div>
        <Link
          to="/doctor/login"
          className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}

export default DoctorNavbar;
