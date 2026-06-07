import mongoose from "mongoose";
import Users from "../models/users.js"
import dotenv from "dotenv"
import validator from "validator"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import express from "express"

import requireAuth from "../middleware/requireAuth.js"

dotenv.config()

const usersRouter = express.Router()

usersRouter.post("/signup", async(req,res)=>{
    const {name , email , password , role} = req.body

    try{
     if(!validator.isEmail(email)){
        return res.status(400).json({error:"Invalid Email"})
     }
      if(!validator.isStrongPassword(password)){
        return res.status(400).json({error:"Please create a strong password"})
     }

     const hashedPassword = await bcrypt.hash(password,10)
     const create = await Users.create({ name , email , password:hashedPassword , role })
     const token = jwt.sing({id:create._id} , `${process.env.SECRET_KEY}`, {expiresIn:"2d"})

     res.status(201).json({mssg:create, token})
    }catch(error){
        res.status(400).json({error:error.message})
    }
})

usersRouter.post("/signin" , async(req,res)=>{
    const {email , password} = req.body

    try{
        if(!validator.isEmail(email)){
        return res.status(400).json({error:"Invalid Email"})
      }
      const User = await Users.find({email:email})
      if(User.length === 0){
        return res.status(400).json({error:"User not found"})
      }
      const compare = await bcrypt.compare(password , User[0].password)
      if(!compare){
        return res.status(400).json({error:"Invalid Password"})
      }
      const token = jwt.sign({id:User._id} , `${process.env.SECRET_KEY}` , {expiresIn:"2d"})
      res.status(200).json({mssg:"LoggedIn successfully",token})
    }catch(error){
        res.status(400).json({error:error.message})
    }
})

usersRouter.get("/", requireAuth ,  async(req,res)=>{
    try{
        const getAll = await Users.find({})
        res.status(200).json(getAll)
    }catch(error){
        res.status(400).json({error:error.message})
    }
})

export default usersRouter

