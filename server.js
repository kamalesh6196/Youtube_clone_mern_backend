import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import connectDB from "./config/db.js"

dotenv.config()
// app to create server
const app = express()
// to allow cross origin request
app.use(cors())
app.use(express.json())

// connected to database
connectDB()

//to test API 
app.get("/", (req,res)=>{
    res.send("API Working")
})

// to start server on port
app.listen(5000, ()=>{
    console.log("server running on port 5000")
})





