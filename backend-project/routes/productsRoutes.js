import express from "express"
import validator from "validator"
import Products from "../models/products.js"


const productsRouter = express.Router()

productsRouter.get("/", async(req,res)=>{
    try {
        const getAll = await Products.find({})
        res.status(200).json(getAll)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

productsRouter.post("/",async(req,res)=>{
    const {productName, category, unitPrice, stockQuantity, supplierID} = req.body
    try{
       const create = await Products.create({productName, category, unitPrice, stockQuantity, supplierID})
       res.status(201).json(create)
    }catch(error){
        res.status(400).json({error:error.message})
    }
})

export default productsRouter