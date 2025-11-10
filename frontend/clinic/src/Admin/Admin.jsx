import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { faker } from "@faker-js/faker";
import Sidebar from "../Admin/Sidebar";

function Admin() {
  const [doctors, setDoctors] = useState([]);
  const [staff, setStaff] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [appointments, setAppointments] = useState([]); // ✅ Added appointments
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        
        const doctorRes = await axios.get("http://localhost:3000/api/admin/doctorsdata");
        const roomRes = await axios.get("http://localhost:3000/api/room/getassignedrooms");

        // ✅ Optional: uncomment if you have appointments API
        // const appointmentRes = await axios.get("http://localhost:3000/api/appointments/all");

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
        // setAppointments(appointmentRes.data.data);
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

        {/* ===== Top Summary Section ===== */}
        <div className="grid grid-cols-2 gap-6 mb-12 md:grid-cols-4">
          <motion.div whileHover={{ scale: 1.05 }} className="p-5 text-center text-white bg-blue-600 shadow-md rounded-xl">
            <h3 className="text-xl font-semibold">Doctors</h3>
            <p className="mt-2 text-3xl font-bold">{doctors.length}</p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="p-5 text-center text-white bg-green-600 shadow-md rounded-xl">
            <h3 className="text-xl font-semibold">Staff</h3>
            <p className="mt-2 text-3xl font-bold">{staff.length}</p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="p-5 text-center text-white bg-purple-600 shadow-md rounded-xl">
            <h3 className="text-xl font-semibold">Rooms</h3>
            <p className="mt-2 text-3xl font-bold">{rooms.length}</p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="p-5 text-center text-white bg-orange-600 shadow-md rounded-xl">
            <h3 className="text-xl font-semibold">Appointments</h3>
            <p className="mt-2 text-3xl font-bold">{appointments.length}</p>
          </motion.div>
        </div>

        {/* =================== Doctors Table =================== */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-bold text-blue-700">👨‍⚕️ All Doctors</h2>
          <div className="overflow-x-auto bg-white shadow-lg rounded-xl">
            <table className="min-w-full border border-gray-200">
              <thead className="text-white bg-blue-600">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Phone</th>
                  <th className="px-4 py-3 text-left">Gender</th>
                  <th className="px-4 py-3 text-left">Speciality</th>
                  <th className="px-4 py-3 text-left">Salary</th>
                  <th className="px-4 py-3 text-left">Room</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((doctor) => (
                  <tr key={doctor._id} className="border-b hover:bg-gray-50">
                    <td className="flex items-center px-4 py-3 space-x-3">
                      <img src={doctor.avatar} alt={doctor.fullname} className="w-10 h-10 rounded-full" />
                      <span>{doctor.fullname}</span>
                    </td>
                    <td className="px-4 py-3">{doctor.email}</td>
                    <td className="px-4 py-3">{doctor.phonenumber}</td>
                    <td className="px-4 py-3">{doctor.gender}</td>
                    <td className="px-4 py-3">{doctor.speciality}</td>
                    <td className="px-4 py-3">Rs. {doctor.Salary}</td>
                    <td className="px-4 py-3">
                      {doctor.roomAssigned ? (
                        <span className="font-medium text-green-600">{doctor.roomAssigned.roomNumber}</span>
                      ) : (
                        <span className="font-medium text-red-500">N/A</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* =================== Staff Table =================== */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-bold text-green-700">👩‍💼 All Staff</h2>
          <div className="overflow-x-auto bg-white shadow-lg rounded-xl">
            <table className="min-w-full border border-gray-200">
              <thead className="text-white bg-green-600">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Phone</th>
                  <th className="px-4 py-3 text-left">Gender</th>
                  <th className="px-4 py-3 text-left">Shift</th>
                  <th className="px-4 py-3 text-left">Designation</th>
                </tr>
              </thead>
              <tbody>
                {staff.map((member) => (
                  <tr key={member._id} className="border-b hover:bg-gray-50">
                    <td className="flex items-center px-4 py-3 space-x-3">
                      <img src={member.avatar} alt={member.fullname} className="w-10 h-10 rounded-full" />
                      <span>{member.fullname}</span>
                    </td>
                    <td className="px-4 py-3">{member.email}</td>
                    <td className="px-4 py-3">{member.phonenumber}</td>
                    <td className="px-4 py-3">{member.gender}</td>
                    <td className="px-4 py-3">{member.shiftType}</td>
                    <td className="px-4 py-3">{member.designation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* =================== Rooms Table =================== */}
        <section>
          <h2 className="mb-4 text-2xl font-bold text-purple-700">🏥 Rooms & Assigned Doctors</h2>
          <div className="overflow-x-auto bg-white shadow-lg rounded-xl">
            <table className="min-w-full border border-gray-200">
              <thead className="text-white bg-purple-600">
                <tr>
                  <th className="px-4 py-3 text-left">Room No</th>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-left">Capacity</th>
                  <th className="px-4 py-3 text-left">Assigned Doctor</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr key={room._id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{room.roomNumber}</td>
                    <td className="px-4 py-3">{room.roomType}</td>
                    <td className="px-4 py-3">{room.capacity}</td>
                    <td className="px-4 py-3">
                      {room.assignedDoctor ? (
                        <span className="font-medium text-green-600">{room.assignedDoctor.fullname}</span>
                      ) : (
                        <span className="font-medium text-red-500">N/A</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Admin;
