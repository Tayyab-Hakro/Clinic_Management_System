import mongoose from "mongoose";

const RoomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: true,
    unique: true,
  },
  roomType: {
    type: String,
    enum: ["single", "double", "suite"],
    required: true,
  },
  capacity: {
    type: Number,
    required: true,
  },

  // ✅ Link the assigned doctor
  assignedDoctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctorsdata", // must match your Doctor model name
    default: null,
  },
});

const RoomModel = mongoose.model("Room", RoomSchema);

export default RoomModel;
