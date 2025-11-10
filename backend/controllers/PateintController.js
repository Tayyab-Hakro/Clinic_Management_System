import PatientModel from "../models/PatientSchema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// 🟢 Signup
export const patientSignup = async (req, res) => {
  try {
    const { fullname, email, password, phonenumber } = req.body;

    // check existing
    const existing = await PatientModel.findOne({ email });
    if (existing) {
      return res
        .status(400)
        .json({ success: false, message: "Email already registered" });
    }

    // hash password
    const hashed = await bcrypt.hash(password, 10);

    const newPatient = new PatientModel({
      fullname,
      email,
      password: hashed,
      phonenumber,
    });

    await newPatient.save();

    res.status(201).json({
      success: true,
      message: "Patient registered successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Signup failed" });
  }
};

// 🟣 Login
export const patientLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const patient = await PatientModel.findOne({ email });
    if (!patient) {
      return res
        .status(404)
        .json({ success: false, message: "Patient not found" });
    }

    const isMatch = await bcrypt.compare(password, patient.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    // generate token
    const token = jwt.sign(
      { id: patient._id, email: patient.email },
      process.env.PATIENT_SECRET_KEY,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      message: "Login successful",
      token,
      data: patient,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Login failed" });
  }
};


export const getPatientProfile = async (req, res) => {
  try {
    const {id} = req.params
    console.log("Fetching patient with id:", id);
    if(!id){
      return res.status(400).json({message: "Patient id is required"})
    }
    const patient = await PatientModel.findById(id)
   res.status(200).json({message: "Patient fetched successfully", data: patient})
  } catch (error) {
  console.error("Error fetching patient:", error);``  
  }
}