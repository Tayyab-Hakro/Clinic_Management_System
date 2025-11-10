import DoctorModel from "../models/DoctorSchema.js";
import RoomModel from "../models/RoomsSchema.js";

// ✅ Create Room
export const Createroom = async (req, res) => {
  try {
    const { roomNumber, roomType, capacity } = req.body;

    if (!roomNumber || !roomType || !capacity) {
      return res.status(400).json({
        success: false,
        message: "Please fill all the fields",
      });
    }

    const existingRoom = await RoomModel.findOne({ roomNumber });
    if (existingRoom) {
      return res.status(400).json({
        success: false,
        message: "Room already exists",
      });
    }

    const room = new RoomModel({ roomNumber, roomType, capacity });
    await room.save();

    return res.status(201).json({
      success: true,
      message: "Room created successfully",
      room,
    });
  } catch (error) {
    console.error("Error in Createroom:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

//  Auto Assign Available Rooms to Unassigned Doctors
export const GetAllRooms = async (req, res) => {
  try {
    const rooms = await RoomModel.find();
    const doctors = await DoctorModel.find();

    const unassignedDoctors = doctors.filter(doc => !doc.roomAssigned);
    const availableRooms = rooms.filter(room => !room.assignedDoctor);

    // Assign available rooms to unassigned doctors
    for (let i = 0; i < availableRooms.length && i < unassignedDoctors.length; i++) {
      const room = availableRooms[i];
      const doctor = unassignedDoctors[i];

      doctor.roomAssigned = room._id;
      room.assignedDoctor = doctor._id ;

      await doctor.save();
      await room.save();
    }

    // Get all updated rooms
    const updatedRooms = await RoomModel.find().populate('assignedDoctor', 'fullname');

    return res.status(200).json({
      success: true,
      message: "Rooms and doctors data fetched successfully. Rooms auto-assigned if available.",
      totalRooms: rooms.length,
      totalDoctors: doctors.length,
      data: updatedRooms,
    });
  } catch (error) {
    console.error("Error in GetAllRooms:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const GetassignedRooms = async (req, res) => {
  try {
    const assignedRooms = await RoomModel.find({
      assignedDoctor: { $ne: null },
    }).populate('assignedDoctor', 'fullname');

    if (!assignedRooms || assignedRooms.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No assigned rooms found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Assigned rooms fetched successfully",
      data: assignedRooms,
    });
  } catch (error) {
    console.error("Error in GetassignedRooms:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
