import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import isAuthAdmin from "./authAdmin";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isAuthenticated = isAuthAdmin();
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Restrict access to protected routes
  useEffect(() => {
    const protectedRoutes = [
      "/admin/dashboard/adddoctor",
      "/admin/dashboard/alldoctorsdata",
    ];

    // If user tries to access protected routes without a token → redirect to login
    if (!isAuthenticated && protectedRoutes.includes(location.pathname)) {
      navigate("/admin/dashboard/login");
    }
  }, [isAuthenticated, location, navigate]);

  // ✅ Logout function
  const logout = () => {
    localStorage.removeItem("adminToken");
    alert("Logout successfully");
    navigate("/admin/dashboard/login");
  };

  // ✅ Navigation items
  const navItems = [
    { name: "Add Doctor", path: "/admin/dashboard/adddoctor" },
    { name: "All Doctors", path: "/admin/dashboard/alldoctorsdata" },
  ];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-gray-100 shadow-md">
      <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl">
        {/* ✅ Logo */}
        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-semibold text-black"
        >
          <Link to="/">Tayyab Clinic</Link>
        </motion.h1>

        {/* ✅ Desktop Menu */}
        <ul className="hidden space-x-8 font-medium text-black md:flex">
          {navItems.map((item, index) => (
            <motion.li
              key={index}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link
                to={item.path}
                className="transition duration-300 hover:text-blue-600"
              >
                {item.name}
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* ✅ Right Side Buttons */}
        <motion.div whileHover={{ scale: 1.05 }} className="hidden md:block">
          {isAuthenticated ? (
            <button
              onClick={logout}
              className="px-5 py-2 font-semibold text-white transition-all duration-300 bg-red-600 rounded-2xl hover:bg-red-700"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/admin/dashboard/login"
              className="px-5 py-2 font-semibold text-white transition-all duration-300 bg-blue-600 rounded-2xl hover:bg-blue-700"
            >
              Login
            </Link>
          )}
        </motion.div>

        {/* ✅ Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-black focus:outline-none"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* ✅ Mobile Dropdown Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="shadow-inner md:hidden bg-gray-50"
        >
          <ul className="flex flex-col items-center py-4 space-y-4">
            {navItems.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className="block text-lg font-medium text-black transition duration-300 hover:text-blue-600"
                >
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              {isAuthenticated ? (
                <button
                  onClick={logout}
                  className="px-5 py-2 font-semibold text-white transition-all duration-300 bg-red-600 rounded-2xl hover:bg-red-700"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/admin/dashboard/login"
                  onClick={() => setMenuOpen(false)}
                  className="px-5 py-2 font-semibold text-white transition-all duration-300 bg-blue-600 rounded-2xl hover:bg-blue-700"
                >
                  Login
                </Link>
              )}
            </li>
          </ul>
        </motion.div>
      )}
    </nav>
  );
}

export default Navbar;
