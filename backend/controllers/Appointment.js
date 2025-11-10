import Appointment from "../models/AppointmentSchema.js";

export const createAppointment = async (req, res) => {
  try {
    const {  doctorId, date, timeSlot } = req.body;

    if ( !doctorId || !date || !timeSlot) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newAppointment = new Appointment({
      doctorId,
      date,
      timeSlot,
    });

    await newAppointment.save();

    res.status(201).json({
      message: "Appointment created successfully",
      data: newAppointment,
    });
  } catch (error) {
    console.error("Error creating appointment:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
