import express from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import UserModel from "../models/user.model.js"

const router = express.Router()


// REGISTER
router.post("/register", async(req,res)=>{

    try{

        let {username,email,password} = req.body

        if(!username || !email || !password){
            return res.status(400).json({msg:"all fields required"})
        }

        let existingUser = await UserModel.findOne({email})

        if(existingUser){
            return res.status(400).json({msg:"user already exists"})
        }

        let hashedPassword = await bcrypt.hash(password,10)

        let newUser = new UserModel({
            username,
            email,
            password:hashedPassword
        })

        await newUser.save()

        return res.status(201).json({msg:"register success"})
    }

    catch(err){
        return res.status(500).json({msg:"error in register"})
    }

})



export default router