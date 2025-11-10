import mongoose from "mongoose";

const StaffSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  phonenumber: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    enum: ["Male", "Female", "Other"],
    required: true,
  },
  shiftType: {
    type: String,
    enum: ["Morning", "Evening", "Night"],
    required: true,
  },
  designation: {
    type: String,
    enum: ["Nurse", "Receptionist", "Cleaner", "Compounder", "Assistant", "Lab Technician", "Other"],
    required: true,
  },
  department: {
    type: String,
    required: false,
  },
  salary: {
    type: Number,
    required: false,
    default: 0,
  },
  joinDate: {
    type: Date,
    default: Date.now,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

const StaffModel = mongoose.model("Staff", StaffSchema);

export default StaffModel;
