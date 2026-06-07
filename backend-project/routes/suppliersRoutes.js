import express from "express"
import validator from "validator"
import Suppliers from "../models/suppliers.js"


const supplierRouter = express.Router()

supplierRouter.get("/", async(req,res)=>{
    try {
        const getAll = await Suppliers.find({})
        res.status(200).json(getAll)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

supplierRouter.post("/",async(req,res)=>{
    const {supplierName, contactPerson, telephone, email, district} = req.body
    try{
        if(!validator.isEmail(email)){
           return res.status(400).json({error:"Invalid Email"})
        } 
       const create = await Suppliers.create({supplierName, contactPerson, telephone, email, district})
       res.status(201).json(create)
    }catch(error){
        res.status(400).json({error:error.message})
    }
})

export default supplierRouter