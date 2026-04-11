import express from "express"

import VideoModel from "../models/video.model.js"

import verifyToken from "../middleware/auth.middleware.js"

const router = express.Router()

// CREATE VIDEO
router.post("/create", verifyToken, async(req, res)=>{
    try{
        let videoData = {
            ...req.body,uploader : req.userId
        }
        let video =new VideoModel(videoData)

        await video.save()

        return res.status(201).json({msg : "video Uploaded",video})
    }
    catch(err){
        return res.status(500).json({msg : "error creating video"})
    }
})

// GET ALL VIDEOS
router.get("/",async(req,res)=>{
    try{
        let videos = await VideoModel.find()

        return res.status(200).json({videos})
    }
    catch(err){
        return res.status(500).json({msg : "error fetching videos"})
    }
})

