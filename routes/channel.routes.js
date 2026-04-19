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

// GET channel videos
router.get("/videos/:channelId", async(req,res)=>{
    try{
        let videos = await VideoModel.find({
            channelId : req.params.channelId
        })

        return res.status(200).json({videos})
    }
    catch(err){
        return res.status(500).json({msg : "error fetching videos"})
    }
})

// GET Channel Details
router.get("/:id", async(req,res)=>{
    try{
        let channel = await ChannelModel.findById(req.params.id).populate("videos")

        return res.status(200).json({channel})
    }
    catch(err){
        return res.status(500).json({msg : "error fetching channel"})
    }
})




export default router