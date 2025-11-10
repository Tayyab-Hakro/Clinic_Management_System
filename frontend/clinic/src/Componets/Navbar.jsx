import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "AllDoctor", path: "/doctor-patient" },
    { name: "MyProfile", path: "/get-profile" },
    { name: "Contact", path: "/contact" },
  ];

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("patientToken");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("patientToken");
    console.log("Token removed");
    setIsLoggedIn(false);
    navigate("/regsiterUser");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Clinic Name */}
          <div className="flex-shrink-0 text-2xl font-bold text-blue-600">
            Clinic
          </div>

          {/* Middle: Nav Items */}
          <nav className="hidden space-x-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="font-medium text-gray-700 hover:text-blue-600"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right: Login / Logout */}
          <div>
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-white transition bg-red-500 rounded hover:bg-red-600"
              >
                Logout
              </button>
            ) : (
              <Link to="/regsiterUser">
                <button className="px-4 py-2 text-white transition bg-red-500 rounded hover:bg-red-600">
                  Login
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
