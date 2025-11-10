import axios from "axios";
import React, { useEffect, useState } from "react";

function PatientFDoctor() {
  const [doctors, setDoctors] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState({}); // store selected slot per doctor
  const [selectedDate, setSelectedDate] = useState({}); // store selected date per doctor

  // Fetch doctors
  const getDoctorsData = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/admin/doctorsdata");
      setDoctors(res.data);
    } catch (err) {
      console.log("Error fetching doctors:", err);
    }
  };

  useEffect(() => {
    getDoctorsData();
  }, []);

  const handleSlotSelect = (doctorId, slot) => {
    setSelectedSlot({ ...selectedSlot, [doctorId]: slot });
  };

  const handleDateChange = (doctorId, date) => {
    setSelectedDate({ ...selectedDate, [doctorId]: date });
  };

  const handleBookAppointment = async (doctorId) => {
    if (!selectedSlot[doctorId]) {
      alert("Please select a time slot first!");
      return;
    }
    if (!selectedDate[doctorId]) {
      alert("Please select a date!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3000/api/Apnt/AddAppointment", {
        doctorId,
        date: selectedDate[doctorId],
        timeSlot: selectedSlot[doctorId],
      });

      alert(res.data.message);

      // Optionally, reset selections for this doctor
      setSelectedSlot({ ...selectedSlot, [doctorId]: "" });
      setSelectedDate({ ...selectedDate, [doctorId]: "" });
    } catch (err) {
      console.log("Error booking appointment:", err);
      alert("Failed to book appointment");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="mb-6 text-3xl font-bold text-center text-blue-600">
        Doctors & Time Slots
      </h1>

      {doctors.length === 0 ? (
        <p className="text-center text-gray-500">Loading doctors...</p>
      ) : (
        <div className="space-y-6">
          {doctors.data.map((doc) => (
            <div
              key={doc._id}
              className="p-6 transition duration-300 bg-white border border-gray-200 shadow-lg rounded-xl hover:shadow-2xl"
            >
              <h2 className="text-2xl font-semibold text-gray-800">{doc.fullname}</h2>
              <p className="mt-1 text-gray-600">Email: {doc.email}</p>
              {doc.phonenumber && <p className="text-gray-600">Phone: {doc.phonenumber}</p>}

              {/* Date Picker per doctor */}
              <div className="mt-4">
                <label className="mr-2 font-medium text-gray-700">Select Date:</label>
                <input
                  type="date"
                  className="px-3 py-2 border rounded-lg"
                  value={selectedDate[doc._id] || ""}
                  onChange={(e) => handleDateChange(doc._id, e.target.value)}
                />
              </div>

              <h3 className="mt-4 font-medium text-gray-700">Available Time Slots:</h3>
              {doc.timeSlots && doc.timeSlots.length > 0 ? (
                <div className="flex flex-wrap gap-3 mt-2">
                  {doc.timeSlots.map((slot, index) => (
                    <button
                      key={index}
                      onClick={() => handleSlotSelect(doc._id, slot)}
                      className={`px-4 py-2 rounded-lg border cursor-pointer transition duration-200
                        ${selectedSlot[doc._id] === slot
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-gray-200 text-gray-700 border-gray-300 hover:bg-blue-100"
                        }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-1 text-gray-500">No time slots available</p>
              )}

              <button
                onClick={() => handleBookAppointment(doc._id)}
                className="px-6 py-2 mt-4 font-semibold text-white transition duration-200 bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PatientFDoctor;
