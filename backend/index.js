import express from "express"
// import mongoose from 'mongoose';
import dotenv from 'dotenv';
// import router from "./routes/UserRoute.js";
import cors from 'cors'
import  AuthRouter from './routes/Authenticationroute.js';
dotenv.config();
const app = express();


app.use(express.json()); 
app.use(cors())
// Connect DB
// mongoose.connect(process.env.MONGO_URI, {
// })
// .then(() => console.log('MongoDB connected'))
// .catch(err => console.error(err));

// // Routes
 app.use('/api/admin', AuthRouter);


// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
