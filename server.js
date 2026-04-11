import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js"

import authRouter from "./routes/auth.routes.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

connectDB()

app.use("/auth",authRouter)

app.get("/", (req,res)=>{
    res.send("API working")
})

app.listen(5000, ()=>{
    console.log("server running")
})