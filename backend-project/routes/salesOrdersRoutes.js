import express from "express"
import salesOrders from "../models/salesOrders.js"

const salesOrdersRouter = express.Router()

salesOrdersRouter.get("/", async(req,res)=>{
    try {
        const getAll = await salesOrders.find({})
        res.status(200).json(getAll)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

salesOrdersRouter.post("/",async(req,res)=>{
    const {orderDate, totalAmount, status, customerID, productID, quantity} = req.body
    try{
       const finalAmount = totalAmount * quantity
       const create = await salesOrders.create({orderDate, totalAmount, status, customerID, productID, quantity})
       res.status(201).json(create)
    }catch(error){
        res.status(400).json({error:error.message})
    }
})

salesOrdersRouter.delete("/:id",async(req,res)=>{
    const {id} = req.params
    try{
     const deleteSale = await salesOrders.findOneAndDelete({_id:id})
     res.status(200).json(deleteSale , "sale deleted successfully")
    }catch(errror){
      res.status(400).json({error:error.message})
    }
})

salesOrdersRouter.patch("/:id",async(req,res)=>{
    const {id} = req.params
    try{
      const updateSale = await salesOrders.findOneAndUpdate({_id:id},{...req.body})
      res.status(200).json({mssg:"sale updated Successfully" , updateSale})
    }catch(error){
      res.status(400).json({error:error.message})
    }
})

salesOrdersRouter.get("/:id",async(req,res)=>{
    const {id} = req.params
    try{
      const sale = await salesOrders.find({_id:id})
      res.status(200).json({ sale })
    }catch(error){
      res.status(400).json({error:error.message})
    }
})


export default salesOrdersRouter