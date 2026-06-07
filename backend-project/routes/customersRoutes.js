import express from "express"
import validator from "validator"
import Products from "../models/products.js"
import Customers from "../models/customers.js"


const customerRouter = express.Router()

customerRouter.get("/", async(req,res)=>{
    try {
        const getAll = await Customers.find({})
        res.status(200).json(getAll)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

customerRouter.post("/",async(req,res)=>{
    const {firstName, lastName, telephone, email, address, district} = req.body
    try{
       const create = await Customers.create({firstName, lastName, telephone, email, address, district})
       res.status(201).json(create)
    }catch(error){
        res.status(400).json({error:error.message})
    }
})

export default customerRouter