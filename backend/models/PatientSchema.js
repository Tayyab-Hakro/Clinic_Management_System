import mongoose from "mongoose";

const PatientSchema = new mongoose.Schema(
  {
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
  },
  { timestamps: true }
);

const PatientModel = mongoose.model("Patient", PatientSchema);
export default PatientModel;
