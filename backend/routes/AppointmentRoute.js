import express from "express"
import { createAppointment } from "../controllers/Appointment.js"


const ApRoute = express.Router()

ApRoute.post("/AddAppointment" , createAppointment)


export default ApRoute