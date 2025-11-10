import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import isAuthAdmin from "./authAdmin";
import { Sidebar } from "lucide-react";
function AddDoctor() {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    phonenumber: "",
    gender: "",
    Salary: "",
    speciality: "",
  });

  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🛑 Check if admin is authenticated before adding doctor
    if (!isAuthAdmin) {
      alert("❌ You are not authorized! Please log in as admin first.");
      return;
    }

    try {
      const token = localStorage.getItem("adminToken"); // get token for authorization
      const res = await axios.post(
        "http://localhost:3000/api/admin/adddoctor",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(res.data.message);
      setFormData({
        fullname: "",
        email: "",
        password: "",
        phonenumber: "",
        gender: "",
        Salary: "",
        speciality: "",
      });

      if (res.data.success) {
        alert("✅ Doctor added successfully!");
      } else {
        alert("⚠️ Error while adding the doctor.");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
    }
  };

  return (

<div className="flex items-center justify-center min-h-screen px-4 bg-gray-100">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md p-8 bg-white shadow-2xl rounded-2xl"
      >
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6 text-2xl font-semibold text-center text-gray-800"
        >
          🩺 Add Doctor
        </motion.h2>

        {message && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-4 text-sm font-medium text-center text-blue-600"
          >
            {message}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { label: "Full Name", name: "fullname", type: "text" },
            { label: "Email", name: "email", type: "email" },
            { label: "Password", name: "password", type: "password" },
            { label: "Phone Number", name: "phonenumber", type: "text" },
            { label: "Salary", name: "Salary", type: "number" },
            { label: "Speciality", name: "speciality", type: "text" },
          ].map((field) => (
            <motion.div
              key={field.name}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <label className="block mb-1 font-medium text-gray-700">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
                className="w-full p-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
              />
            </motion.div>
          ))}

          {/* Gender Dropdown */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <label className="block mb-1 font-medium text-gray-700">
              Gender
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="w-full p-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-2 mt-4 font-semibold text-white transition-all bg-blue-600 rounded-md shadow-md hover:bg-blue-700"
          >
            Add Doctor
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}

export default AddDoctor;
