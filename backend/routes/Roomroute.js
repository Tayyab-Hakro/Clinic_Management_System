import express from 'express';
import { Createroom, GetAllRooms } from '../controllers/RoomController.js';
import { isLoggedAdmin } from '../auth/isAdminloggedIn.js';
import { GetassignedRooms } from '../controllers/RoomController.js';
const roomrouter = express.Router();


roomrouter.post('/addroom',  Createroom);
roomrouter.put('/getallrooms',  GetAllRooms);
roomrouter.get('/getassignedrooms',  GetassignedRooms);


export default roomrouter;
