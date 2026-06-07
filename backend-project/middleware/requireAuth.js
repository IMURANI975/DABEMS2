import jwt from "jsonwebtoken"
import mongoose from "mongoose"
import Users from "../models/users.js"

const requireAuth = async (req,res,next)=>{

    const {authorization} = req.headers

    if(!authorization){
        return res.status(401).json({error:"Authorization token is required"})
    }

    try{
        const token = authorization.split(" ")[1]
        const {id} = jwt.verify(token , `${process.env.SECRET_KEY}`)
        req.user = await Users.find({_id:id}).select("_id")
        next()
    
    }catch(error){
        res.status(400).json({error:error.message})
    }
}

export default requireAuth