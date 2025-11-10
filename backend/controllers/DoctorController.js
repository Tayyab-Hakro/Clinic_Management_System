import DoctorModel from "../models/DoctorSchema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import StaffModel from "../models/StaffSchema.js";

// ➤ Register Doctor
export const AddDoctor = async (req, res) => {
  try {
    const { fullname, email, password, phonenumber, gender, Salary, speciality , timeSlots} = req.body;

    // ✅ Proper validation check
    if (!fullname || !email || !password || !phonenumber || !gender || !Salary || !speciality || !timeSlots) {
      return res.status(400).json({ success: false, message: "Please fill all the fields" });
    }

    // ✅ Check if doctor already exists
    const existing = await DoctorModel.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: "Doctor already exists" });
    }

    // ✅ Validate gender
    if (!["male", "female"].includes(gender.toLowerCase())) {
      return res.status(400).json({ success: false, message: "Invalid gender value" });
    }

    // ✅ Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const doctor = new DoctorModel({
      fullname,
      email,
      password: hashedPassword,
      phonenumber,
      gender,
      Salary,
      speciality,
      timeSlots : timeSlots && timeSlots.length > 0 ? timeSlots: "undefined"
    });

    await doctor.save();

    return res.status(201).json({
      success: true,
      message: "Doctor registered successfully",
      doctor,
    });
  } catch (error) {
    console.error("Error in AddDoctor:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// ➤ Doctor Login
export const DoctorLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Input validation
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Please fill all the fields" });
    }

    // ✅ Find doctor by email
    const doctor = await DoctorModel.findOne({ email });
    if (!doctor) {
      return res.status(404).json({ success: false, message: "Doctor not found" });
    }

    // ✅ Ensure password exists
    if (!doctor.password) {
      return res.status(500).json({ success: false, message: "Doctor password missing in database" });
    }

    // ✅ Compare password
    const isMatch = await bcrypt.compare(password, doctor.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    // ✅ Generate token
    const token = jwt.sign(
      { id: doctor._id, email: doctor.email },
      process.env.DOCTOR_SECRET_KEY,
      { expiresIn: "1d" }
    );

    // ✅ Response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      doctor: {
        fullname: doctor.fullname,
        email: doctor.email,
        speciality: doctor.speciality,
      },
    });
  } catch (error) {
    console.error("Error in DoctorLogin:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
export const AllDoctorData = async (req, res) => {
  try {
    const getdata = await DoctorModel.find();
    const allstaff = await StaffModel.find();


    if ( getdata.length > 0 && allstaff.length > 0) {
      return res.status(200).json({
        success: true,
        message: "Data fetched successfully",
        data: getdata,
        staff:allstaff
      });
    } else {
      return res.status(404).json({
        success: false,
        message: "No doctor data found",
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};