import StaffModel from "../models/StaffSchema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// 🟢 Staff Signup
export const staffSignup = async (req, res) => {
  try {
    const { fullname, email, password, phonenumber, gender, shiftType, designation } = req.body;

    // Check if already registered
    const existing = await StaffModel.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const staff = new StaffModel({
      fullname,
      email,
      password: hashedPassword,
      phonenumber,
      gender,
      shiftType,
      designation,
    });

    await staff.save();
    res.status(201).json({ success: true, message: "Staff registered successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Signup failed" });
  }
};

// 🟢 Staff Login (only email + password)
export const staffLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check staff exists
    const staff = await StaffModel.findOne({ email });
    if (!staff) {
      return res.status(404).json({ success: false, message: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, staff.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    // Generate token
    const token = jwt.sign(
      { id: staff._id, },
      process.env.STAFF_SECRET_KEY,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      staff: {
        fullname: staff.fullname,
        email: staff.email,
        designation: staff.designation,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Login failed" });
  }
};
