//(supplierID, supplierName, contactPerson, telephone, email, district

import mongoose from "mongoose"

const supplierSchema = new mongoose.Schema({
    supplierName:{
        type:String,
        required:true
    },
   contactPerson:{
        type:String,
        required:true
    },
   telephone:{
        type:String,
        required:true
    },
   email:{
        type:String,
        required:true,
        unique:true
    },
    district:{
        type:String,
        required:true
    }
},{timestamps:true})

export default mongoose.model("Suppliers",supplierSchema)