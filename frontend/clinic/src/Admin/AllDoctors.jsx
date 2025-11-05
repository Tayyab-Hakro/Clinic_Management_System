import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function AllDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/admin/doctorsdata");
        setDoctors(response.data.data);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-lg font-semibold">
        Loading doctors...
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-10 bg-gray-100">
      <h1 className="mb-10 text-3xl font-bold text-center text-gray-900">
        All Doctors
      </h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doctor) => (
          <motion.div
            key={doctor._id}
            className="p-6 transition-all duration-300 bg-white shadow-lg rounded-2xl hover:shadow-2xl"
            whileHover={{ scale: 1.03 }}
          >
            <h2 className="mb-2 text-xl font-semibold text-gray-800">
              {doctor.fullname}
            </h2>
            <p className="mb-1 text-gray-600">
              <span className="font-medium">Email:</span> {doctor.email}
            </p>
            <p className="mb-1 text-gray-600">
              <span className="font-medium">Phone:</span> {doctor.phonenumber}
            </p>
            <p className="mb-1 text-gray-600 capitalize">
              <span className="font-medium">Gender:</span> {doctor.gender}
            </p>
            <p className="mb-1 text-gray-600">
              <span className="font-medium">Speciality:</span>{" "}
              {doctor.speciality}
            </p>
            <p className="mb-1 text-gray-600">
              <span className="font-medium">Salary:</span> Rs. {doctor.Salary}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default AllDoctors;
