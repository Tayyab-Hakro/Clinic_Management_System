import express from "express";
import { patientSignup, patientLogin } from "../controllers/PateintController.js";
import { getPatientProfile } from "../controllers/PateintController.js";
const router = express.Router();

router.post("/signup", patientSignup);
router.post("/login", patientLogin);
router.get("/getprofile/:id", getPatientProfile);


export default router;
