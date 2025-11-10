import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import isAuthAdmin from "./authAdmin";

function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(true);
  const isAuthenticated = isAuthAdmin();
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Restrict access to protected routes
  useEffect(() => {
    const protectedRoutes = [
      "/admin/dashboard/adddoctor",
      "/admin/dashboard/addstaff",
      "/admin/dashboard/addrooms",
    ];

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
    { name: "All Employees", path: "/admin/dashboard/alldoctorsdata" },
    { name: "Add Staff", path: "/admin/dashboard/addstaff" },
    { name: "Add Rooms", path: "/admin/dashboard/addrooms" },
  ];

  return (
    <div className="flex h-screen">
      {/* ===== Sidebar ===== */}
      <motion.aside
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 120 }}
        className="fixed md:relative w-[80%] md:w-[100%] h-full bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-2xl flex flex-col justify-between"
      >
        {/* ===== Top Section (Logo + Toggle) ===== */}
        <div>
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-700">
            <motion.h1
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text"
            >
              Tayyab Clinic
            </motion.h1>
            <button
              className="text-white md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {/* ===== Navigation Links ===== */}
          {menuOpen && (
            <ul className="flex flex-col p-5 space-y-3">
              {navItems.map((item, index) => (
                <motion.li
                  key={index}
                  whileHover={{ scale: 1.03, x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link
                    to={item.path}
                    className={`block w-full px-4 py-3 rounded-lg font-medium transition-all duration-300 
                    ${
                      location.pathname === item.path
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg"
                        : "hover:bg-gray-700/60"
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          )}
        </div>

        {/* ===== Bottom Section (Auth Buttons) ===== */}
        <div className="p-5 border-t border-gray-700">
          {isAuthenticated ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={logout}
              className="w-full px-5 py-3 font-semibold text-white transition-all duration-300 shadow-lg bg-gradient-to-r from-red-600 to-red-700 rounded-xl hover:from-red-700 hover:to-red-800"
            >
              Logout
            </motion.button>
          ) : (
            <Link
              to="/admin/dashboard/login"
              className="block w-full px-5 py-3 font-semibold text-center text-white transition-all duration-300 shadow-lg bg-gradient-to-r from-blue-600 to-purple-700 rounded-xl hover:from-blue-700 hover:to-purple-800"
            >
              Login
            </Link>
          )}
        </div>
      </motion.aside>

    </div>
  );
}

export default Sidebar;
