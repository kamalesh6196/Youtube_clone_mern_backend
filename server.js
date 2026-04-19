import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js"

import authRouter from "./routes/auth.routes.js"
import videoRouter from "./routes/video.routes.js"
import commentRouter from "./routes/comment.routes.js"
import channelRouter from "./routes/channel.routes.js"

dotenv.config()

const app = express()

app.use(cors())

app.use(express.json())   

connectDB()
// connecting app with authRouter
app.use("/auth",authRouter)

// connecting app with videorouter
app.use("/videos", videoRouter)

//connecting app with commentRouter
app.use("/comments", commentRouter)

// connecting app with channelRouter
app.use("/channels", channelRouter)

app.get("/", (req,res)=>{
    res.send("API working")
})

app.listen(5000, ()=>{
    console.log("server running")
})