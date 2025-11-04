import {Errorhanlder, Successhanlder} from '../helpers/helper.js';
import jwt from "jsonwebtoken"
export const adminLogin = async(req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.Admin_email &&
      password === process.env.Admin_Password
    ) {
      const token = await jwt.sign("token", process.env.ADMIN_SECRETKEY)
      return Successhanlder(res, "Admin login successful" , token);
    } else {
      return Errorhanlder()
    }
  } catch (error) {
    console.error("Admin login error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};