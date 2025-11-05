import express from "express"
import { adminLogin } from "../controllers/AdminController.js"
import { AddDoctor, DoctorLogin } from "../controllers/DoctorController.js"
import { isLoggedAdmin } from "../auth/isAdminloggedIn.js"
import { AllDoctorData } from "../controllers/DoctorController.js"


 const route = express.Router()

route.post("/adminlogin" , adminLogin)
route.post("/adddoctor" , isLoggedAdmin, AddDoctor)
route.post("/logindoctor" , DoctorLogin)
route.get("/doctorsdata" , AllDoctorData)



export default route