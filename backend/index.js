import express from "express"
import cors from 'cors'
import  AuthRouter from './routes/Authenticationroute.js';
import { connectDB } from "./auth/DbConnection.js";
import dotenv from "dotenv"
import Patientrouter from "./routes/Patient.js";
import roomrouter from "./routes/Roomroute.js";
import ApRoute from "./routes/AppointmentRoute.js";
dotenv.config();
const app = express();


app.use(express.json()); 
app.use(cors())

connectDB()
// Routes
app.use('/api/admin', AuthRouter);
 app.use('/api/user', Patientrouter);
 app.use('/api/room', roomrouter);
 app.use("/api/Apnt", ApRoute);




// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
