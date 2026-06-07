//orderID, orderDate, totalAmount, status, customerID, productID, quantity

import mongoose from "mongoose"
import Customers from "./customers.js"
import Suppliers from "./suppliers.js"
import Products from "./products.js"

const salesOrdersSchema = new mongoose.Schema({
    orderDate:{
        type:String,
        required:true
    },
    totalAmount:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        required:true
    },
    customerID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Customers",
        required:true
    },
    productID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Products",
        required:true
    },
    quantity:{
        type:Number,
        required:true
    }
},{timestamps:true})

export default mongoose.model("SalesOrders" , salesOrdersSchema)