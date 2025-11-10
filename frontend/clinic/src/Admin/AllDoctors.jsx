import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { faker } from "@faker-js/faker";
import Sidebar from "./Sidebar";

function AdminDashboard() {
  const [doctors, setDoctors] = useState([]);
  const [staff, setStaff] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const doctorRes = await axios.get("http://localhost:3000/api/admin/doctorsdata");
        const roomRes = await axios.get("http://localhost:3000/api/room/getassignedrooms");

        const doctorsWithAvatar = doctorRes.data.data.map((doc) => ({
          ...doc,
          avatar: faker.image.avatar(),
        }));

        const staffWithAvatar = doctorRes.data.staff.map((st) => ({
          ...st,
          avatar: faker.image.avatar(),
        }));

        setDoctors(doctorsWithAvatar);
        setStaff(staffWithAvatar);
        setRooms(roomRes.data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-lg font-semibold text-gray-700">
        Loading data...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* ===== Sidebar ===== */}
    <div className="w-[260px] hidden md:block">
        <Sidebar />
      </div>
      {/* ===== Main Content ===== */}
      <div className="flex-1 px-6 py-10 overflow-y-auto">
        <h1 className="mb-10 text-4xl font-extrabold text-center text-gray-900">
          Admin Dashboard
        </h1>

        {/* =================== Doctors Section =================== */}
        <section className="mb-16">
          <h2 className="mb-6 text-3xl font-bold text-center text-blue-700">
            👨‍⚕️ All Doctors
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <motion.div
                key={doctor._id}
                className="p-6 transition-all duration-300 bg-white border-l-4 border-blue-500 shadow-lg rounded-2xl hover:shadow-2xl"
                whileHover={{ scale: 1.03 }}
              >
                <img
                  src={doctor.avatar}
                  alt={doctor.fullname}
                  className="w-24 h-24 mx-auto mb-4 border-4 border-blue-300 rounded-full"
                />
                <h3 className="text-xl font-semibold text-center text-gray-800">
                  {doctor.fullname}
                </h3>
                <div className="mt-3 space-y-1 text-sm text-gray-600">
                  <p><span className="font-medium">Email:</span> {doctor.email}</p>
                  <p><span className="font-medium">Phone:</span> {doctor.phonenumber}</p>
                  <p><span className="font-medium">Gender:</span> {doctor.gender}</p>
                  <p><span className="font-medium">Speciality:</span> {doctor.speciality}</p>
                  <p><span className="font-medium">Salary:</span> Rs. {doctor.Salary}</p>
                  <p>
                    <span className="font-medium">Time Slots:</span>{" "}
                    {doctor.timeSlots.join(", ")}
                  </p>
                  {doctor.roomAssigned ? (
                    <p className="mt-2 font-medium text-green-600">
                      Assigned Room: {doctor.roomAssigned.roomNumber || "N/A"}
                    </p>
                  ) : (
                    <p className="mt-2 font-medium text-red-500">No Room Assigned</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* =================== Staff Section =================== */}
        <section className="mb-16">
          <h2 className="mb-6 text-3xl font-bold text-center text-green-700">
            👩‍💼 All Staff
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {staff.map((member) => (
              <motion.div
                key={member._id}
                className="p-6 transition-all duration-300 bg-white border-l-4 border-green-500 shadow-lg rounded-2xl hover:shadow-2xl"
                whileHover={{ scale: 1.03 }}
              >
                <img
                  src={member.avatar}
                  alt={member.fullname}
                  className="w-24 h-24 mx-auto mb-4 border-4 border-green-300 rounded-full"
                />
                <h3 className="text-xl font-semibold text-center text-gray-800">
                  {member.fullname}
                </h3>
                <div className="mt-3 space-y-1 text-sm text-gray-600">
                  <p><span className="font-medium">Email:</span> {member.email}</p>
                  <p><span className="font-medium">Phone:</span> {member.phonenumber}</p>
                  <p><span className="font-medium">Gender:</span> {member.gender}</p>
                  <p><span className="font-medium">Shift:</span> {member.shiftType}</p>
                  <p><span className="font-medium">Designation:</span> {member.designation}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* =================== Rooms Section =================== */}
        <section>
          <h2 className="mb-6 text-3xl font-bold text-center text-purple-700">
            🏥 Rooms & Assigned Doctors
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <motion.div
                key={room._id}
                className="p-6 transition-all duration-300 bg-white border-l-4 border-purple-500 shadow-lg rounded-2xl hover:shadow-2xl"
                whileHover={{ scale: 1.03 }}
              >
                <h3 className="text-xl font-semibold text-center text-gray-800">
                  Room #{room.roomNumber}
                </h3>
                <div className="mt-3 space-y-1 text-sm text-gray-600">
                  <p><span className="font-medium">Type:</span> {room.roomType}</p>
                  <p><span className="font-medium">Capacity:</span> {room.capacity}</p>
                  {room.assignedDoctor ? (
                    <p className="mt-2 font-medium text-green-600">
                      Assigned Doctor: {room.assignedDoctor.fullname || "N/A"}
                    </p>
                  ) : (
                    <p className="mt-2 font-medium text-red-500">No Doctor Assigned</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default AdminDashboard;
