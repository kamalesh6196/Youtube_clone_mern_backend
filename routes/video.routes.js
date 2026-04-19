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

// Get Single video
router.get("/:id",async(req,res)=>{
    try{
        let video = await VideoModel.findById(req.params.id)

        return res.status(200).json({video})
    }
    catch(err){
        return res.status(500).json({msg : "Error fetching video"})
    }
})

// Update Video by id
router.put("/:id", verifyToken, async(req,res)=>{
    try{
        let updatedVideo = await VideoModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new : true}
        )
        return res.status(200).json({
            msg : "video updated",
            updatedVideo
        })
    }
    catch(err){
        return res.status(500).json({msg : "error updating video"})
    }
})

// Delete Video 
router.delete("/:id", verifyToken, async(req,res)=>{
    try{
        await VideoModel.findByIdAndDelete(req.params.id)

        return res.status(200).json({msg : "Video deleted"})
    }
    catch(err){
        return res.status(500).json({msg : "Error deleting video"})
    }
})

// Search By Title
router.get("/search/title", async(req,res)=>{
    try{
        let {q} = req.query

        let videos = await VideoModel.find({
            title : {$regex : q, $options : "i"}
        })

        return res.status(200).json({videos})
    }
    catch(err){
        res.status(500).json({msg : "search error"})
    }
})

// FIlter By category
router.get("/filter/category", async(req,res)=>{
    try{
        let {category} = req.query
        
        let videos = await VideoModel.find({category})

        return res.status(200).json({videos})
    }
    catch(err){
        return res.status(500).json({msg : "filter error"})
    }
})

// LIKE VIDEO
router.put("/like/:id", async(req,res)=>{

    let video = await VideoModel.findByIdAndUpdate(

        req.params.id,

        {$inc:{likes:1}},

        {new:true}

    )

    res.json(video)

})


// DISLIKE VIDEO
router.put("/dislike/:id", async(req,res)=>{

    let video = await VideoModel.findByIdAndUpdate(

        req.params.id,

        {$inc:{dislikes:1}},

        {new:true}

    )

    res.json(video)

})

export default router