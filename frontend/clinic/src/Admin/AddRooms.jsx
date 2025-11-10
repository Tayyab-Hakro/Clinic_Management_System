import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify"; // optional if using toast notifications

function AddRooms() {
  const [formData, setFormData] = useState({
    roomNumber: "",
    roomType: "",
    capacity: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/api/room/addroom", formData);
      if (res.data.success) {
        alert(res.data.message || "Room created successfully!");
        toast.success(res.data.message || "Room created successfully!");
        setFormData({ roomNumber: "", roomType: "", capacity: "" });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Error creating room");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
         <div className="w-[260px] hidden md:block">
        <Sidebar />
      </div>
      <div className="w-full max-w-md p-6 bg-white shadow-lg rounded-2xl">
        <h2 className="mb-6 text-2xl font-semibold text-center">Add New Room</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Room Number</label>
            <input
              type="text"
              name="roomNumber"
              value={formData.roomNumber}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter room number"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Room Type</label>
            <input
              type="text"
              name="roomType"
              value={formData.roomType}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter room type (e.g. ICU, Normal)"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Capacity</label>
            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter capacity"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 text-white transition-all bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Create Room
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddRooms;
