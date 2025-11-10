import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function AddStaff() {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    phonenumber: "",
    gender: "",
    shiftType: "",
    designation: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const adminToken = localStorage.getItem("adminToken");
      const res = await axios.post(
        "http://localhost:3000/api/admin/staffsignup",
        formData,
        {
          headers: { Authorization: `Bearer ${adminToken}` },
        }
      );
      setMessage(res.data.message);
      setFormData({
        fullname: "",
        email: "",
        password: "",
        phonenumber: "",
        gender: "",
        shiftType: "",
        designation: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Signup failed, please try again."
      );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 md:flex-row">
      {/* Left Side: Form */}
      <div className="flex items-center justify-center flex-1 p-8 bg-gray-900">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md p-10 border border-gray-700 shadow-xl bg-gray-800/60 backdrop-blur-lg rounded-2xl"
        >
          <h2 className="mb-8 text-3xl font-semibold text-center text-white">
            🩺 Add New Staff Member
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Input Fields */}
            {[
              { label: "Full Name", name: "fullname", type: "text" },
              { label: "Email", name: "email", type: "email" },
              { label: "Password", name: "password", type: "password" },
              { label: "Phone Number", name: "phonenumber", type: "text" },
            ].map((field, i) => (
              <div key={i}>
                <label className="block mb-1 font-medium text-gray-300">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="w-full p-3 text-white placeholder-gray-400 transition bg-gray-700 border border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  required
                />
              </div>
            ))}

            {/* Gender */}
            <div>
              <label className="block mb-1 font-medium text-gray-300">
                Gender
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-400"
                required
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            {/* Shift */}
            <div>
              <label className="block mb-1 font-medium text-gray-300">
                Shift Type
              </label>
              <select
                name="shiftType"
                value={formData.shiftType}
                onChange={handleChange}
                className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-400"
                required
              >
                <option value="">Select shift</option>
                <option value="Morning">Morning</option>
                <option value="Evening">Evening</option>
                <option value="Night">Night</option>
              </select>
            </div>

            {/* Designation */}
            <div>
              <label className="block mb-1 font-medium text-gray-300">
                Designation
              </label>
              <input
                type="text"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                className="w-full p-3 text-white placeholder-gray-400 transition bg-gray-700 border border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                required
              />
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full py-3 font-semibold text-white transition bg-indigo-600 hover:bg-indigo-700 rounded-xl"
            >
              Add Staff
            </motion.button>
          </form>

          {message && (
            <p className="mt-6 font-medium text-center text-indigo-300">
              {message}
            </p>
          )}
        </motion.div>
      </div>

      {/* Right Side: Info Panel */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center justify-center flex-1 p-10 text-white bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500"
      >
        <h2 className="mb-4 text-4xl font-bold text-center">
          Welcome Admin 👋
        </h2>
        <p className="max-w-md text-lg text-center opacity-90">
          Manage your clinic staff efficiently.  
          Add new members, assign shifts, and organize your clinic with ease.
        </p>
      </motion.div>
    </div>
  );
}

export default AddStaff;
