import mongoose from "mongoose"

//making another schema for defining  working hours for doctor in different different hospital
//.............................................................











const doctorSchema=new mongoose.Schema({

  name:{
    type:String,
    required:true
  },
  salary:{
    type:String,
    required:true
  },
  qualification:{
    type:String,
    required:true
  },
  experienceInYears:{
    type:Number,
    default:0
  },
  worksInHospitals:[
    {
      type:mongoose.Schema.Types.ObjectId,
      ref:"Hospital"
    }
  ]
  





},{timestamps:true});

export const Doctor=mongoose.model("Doctor",doctorSchema);