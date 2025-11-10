import mongoose from "mongoose";

const DoctorSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phonenumber: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    enum: ["male", "female"],
    required: true,
  },
  speciality: {
    type: String,
    enum: [
      "Cardiologist",
      "Dentist",
      "Dermatologist",
      "General Physician",
    ],
    required: true,
  },
  timeSlots: {
    type: [String],
    default: [
      "9:00 AM - 11:00 AM",
      "11:00 AM - 1:00 PM",],
    },

  // ✅ Link back to assigned room
  roomAssigned: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Room",
    default: null,
  },
});

const DoctorModel = mongoose.model("Doctorsdata", DoctorSchema);

export default DoctorModel;
