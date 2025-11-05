import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const HandleForm = async () => {
    try {
      const res = await axios.post("http://localhost:3000/api/admin/adminlogin", {
        email,
        password,
      });

      if (res.data && res.data.token) {
        localStorage.setItem("adminToken", res.data.token);
        console.log("Token received:", res.data.token);

        alert("Login successful!");
        navigate("/admin/dashboard");
      } else {
        alert("Invalid response or token missing");
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("Invalid credentials or server error");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-xl">
        <h2 className="mb-2 text-3xl font-bold text-center text-gray-800">
          Admin Login
        </h2>
        <p className="mb-8 text-center text-gray-600">
          Sign in to your account
        </p>

        <div className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-700"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={HandleForm}
            className="w-full py-3 font-semibold text-white transition duration-200 bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg"
          >
            Login
          </button>
        </div>

        <p className="mt-6 text-center text-gray-600">
          <span className="font-medium text-blue-600 cursor-pointer hover:text-blue-700">
            Forgot password?
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;
