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

// LOGIN
router.post("/login", async(req,res)=>{

    try{

        let {email,password} = req.body

        let user = await UserModel.findOne({email})

        if(!user){
            return res.status(400).json({msg:"user not found"})
        }

        let isMatch = await bcrypt.compare(password,user.password)

        if(!isMatch){
            return res.status(400).json({msg:"invalid password"})
        }

        let token = jwt.sign(
            {userId:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        )

        return res.status(200).json({
            msg:"login success",
            token,
            username:user.username
        })

    }

    catch(err){
        return res.status(500).json({msg:"error in login"})
    }

})

export default router