//productID, productName, category, unitPrice, stockQuantity, supplierID
import mongoose from "mongoose"
import Suppliers from "./suppliers.js"

const productsSchema = new mongoose.Schema({
      productName:{
        type:String,
        required:true
      },
      category:{
        type:String,
        required:true
      },
      unitPrice:{
        type:Number,
        required:true
      },
     stockQuantity:{
        type:Number,
        required:true
      },
      supplierID:{
       type:mongoose.Schema.Types.ObjectId,
       ref:"Suppliers",
       required:true
      }
},{timestamps:true})

export default mongoose.model("Products",productsSchema)