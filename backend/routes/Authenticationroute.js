import express from "express"
import { adminLogin } from "../controllers/AdminController.js"



 const route = express.Router()

route.post("/adminlogin" , adminLogin)
export default route