import express from "express"

import ChannelModel from "../models/channel.model.js"

import VideoModel from "../models/video.model.js"

import verifyToken from "../middleware/auth.middleware.js"

const router = express.Router()

//Create Channel
router.post("/create", verifyToken, async(req, res)=>{
    try{
        let channelData = {
            ...req.body, owner : req.userId
        }

        let channel = new ChannelModel(channelData)

        await channel.save()

        return res.status(201).json({msg : "Channel created", channel})
    }
    catch(err){
        return res.status(500).json({msg : "error creating channel"})
    }
}) 


export default router