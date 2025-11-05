import mongoose from "mongoose";

const DoctorSchema = new mongoose.Schema({
    fullname :{
        type : String,
        required : true
    },password :{
        type : String,
        required : true
    },
     email :{
        type : String,
        required : true
    },  phonenumber :{
        type : String,
        required : true
    }, gender :{
        type : String,
        enum : ["male" , "female"],
        required : true
    }, speciality: {
         type: String,
         enum: [
            "Cardiologist",
                "Dentist",
                "Dermatologist",
            "General Physician"
            ],
  required: true,
},
     Salary :{
        type : String,
  required: true

    }
})

const DoctorModel = mongoose.model("Doctorsdata" , DoctorSchema)
export default DoctorModel