import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginDoctor() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill all the fields");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3000/api/admin/logindoctor", {
        email,
        password,
      });

      if (res.data.success) {
        // ✅ Save token and doctor info in localStorage
        localStorage.setItem("doctorToken", res.data.token);
        localStorage.setItem("doctorInfo", JSON.stringify(res.data.doctor));

        // ✅ Redirect doctor to dashboard (or anywhere)
        navigate("/doctor/dashboard");
      } else {
        setError(res.data.message || "Login failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Server error");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md p-8 bg-white rounded shadow-md"
      >
        <h2 className="mb-6 text-2xl font-bold text-center">Doctor Login</h2>
        {error && (
          <p className="mb-4 text-center text-red-500">{error}</p>
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-6 border rounded"
        />
        <button
          type="submit"
          className="w-full p-2 text-white transition bg-blue-500 rounded hover:bg-blue-600"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginDoctor;
