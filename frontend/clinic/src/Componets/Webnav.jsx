// import React, { useState, useEffect } from "react";
// import { Menu, X } from "lucide-react";
// import { Link } from "react-router-dom";
// function Webnav() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Check token on component mount
//   useEffect(() => {
//     const token = localStorage.getItem("patientToken");
//     console.log("Retrieved token:", token);
//     setIsLoggedIn(!!token);
//   }, []);

//   // Logout function
//   const handleLogout = () => {
//     let removeitem =localStorage.removeItem(token);
//    console.log("removed item",removeitem);
//     alert("Logged out successfully! and you are redirected to login page");
    
//     setIsLoggedIn(false);
//     window.location.href = "/login"; // redirect to login
//   };

//   const navItems = [
//     { name: "Home", link: "/" },
//     { name: "About", link: "/about" },
//     { name: "Services", link: "/services" },
//     { name: "Contact", link: "/contact" },

//   ];

//   return (
//     <nav className="text-white bg-red-900">
//       <div className="flex items-center justify-between max-w-6xl px-6 py-4 mx-auto">
//         {/* Logo */}
//         <h1 className="text-2xl font-semibold">ClinicCare</h1>

//         {/* Desktop Menu */}
//         <ul className="hidden gap-8 text-lg md:flex">
//           {navItems.map((item) => (
//             <li key={item.name}>
//               <a
//                 href={item.link}
//                 className="transition-colors duration-200 hover:text-gray-300"
//               >
//                 {item.name}
//               </a>
//             </li>
//           ))}
//           {/* Conditionally Render Login/Logout */}
//           {isLoggedIn ? (
//             <li>
//               <button
//                 onClick={handleLogout}
//                 className="px-4 py-1 font-medium text-white bg-red-700 rounded hover:bg-red-800"
//               >
//                 Logout
//               </button>
//             </li>
//           ) : (
//             <li>
//               <Link
//                 to="/regsiterUser"
//                 className="px-4 py-1 font-medium text-white bg-green-700 rounded hover:bg-green-800"
//               >
//                 Login
//               </Link>
//             </li>
//           )}
//         </ul>

//         {/* Mobile Menu Button */}
//         <button
//           onClick={() => setMenuOpen(!menuOpen)}
//           className="md:hidden focus:outline-none"
//         >
//           {menuOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </div>

//       {/* Mobile Dropdown */}
//       {menuOpen && (
//         <ul className="px-6 pb-4 space-y-3 bg-red-800 md:hidden">
//           {navItems.map((item) => (
//             <li key={item.name}>
//               <a
//                 href={item.link}
//                 className="block py-2 text-lg border-b border-red-700 hover:text-gray-200"
//               >
//                 {item.name}
//               </a>
//             </li>
//           ))}

//           {isLoggedIn ? (
//             <li>
//               <button
//                 onClick={handleLogout}
//                 className="block w-full py-2 text-lg font-medium text-left text-white bg-red-700 rounded hover:bg-red-800"
//               >
//                 Logout
//               </button>
//             </li>
//           ) : (
//             <li>
//               <Link
//                 to="/regsiterUser"
//                 className="block py-2 text-lg font-medium text-white bg-green-700 rounded hover:bg-green-800"
//               >
//                 Login
//               </Link>
//             </li>
//           )}
//         </ul>
//       )}
//     </nav>
//   );
// }

// export default Webnav;
