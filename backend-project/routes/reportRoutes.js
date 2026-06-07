import express from "express"
import SalesOrders from "../models/salesOrders.js"
import mongoose from "mongoose"

const reportRouter = express.Router()

reportRouter.get("/",async(req,res)=>{
    const now  = new Date()
    const startOfMonth = new Date(
        now.getFullYear(),
        now.getMonth(),
        1
    )
    const startOfNextMonth = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        1
    )

    try{
        const report = await SalesOrders.find({
           createdAt:{
            $gte: startOfMonth,
            $lt: startOfNextMonth
           }
        })

        res.status(200).json(report)
    }catch(error){
        res.status(400).json({error:error.message})
    }
})

export default reportRouter