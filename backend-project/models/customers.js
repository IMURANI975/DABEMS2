//customerID, firstName, lastName, telephone, email, address, district

import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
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
    address:{
        type:String,
        required:true
    },
    district:{
        type:String,
        required:true
    }
},{timestamps:true})

export default mongoose.model("Customers" , customerSchema)