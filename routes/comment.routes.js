import express from "express"

import CommentModel from "../models/comment.model.js"

import verifyToken from "../middleware/auth.middleware.js"

const router = express.Router()

// Add Comment
router.post("/create", verifyToken, async(req,res)=>{
    try{
        let commentData = {
            ...req.body,
            userId : req.userId
        }
        let comment = new CommentModel(commentData)

        await comment.save()

        return res.status(201).json({msg : "comment added", comment})
    }
    catch(err){
        return res.status(500).json({msg :"error adding comment" })
    }
})

// Get comments for the video 
 router.get("/:videoId", async(req,res)=>{
      try{
        let comments = await CommentModel.find({
            videoId : req.params.videoId
        })

        return res.status(200).json({comments})
      }
      catch(err){
        return res.status(500).json({msg : "error fetching comments"})
      }
 })

//  update comment
router.put("/:id", verifyToken, async(req,res)=>{
    try{
        let updatedComment = await CommentModel.findByIdAndUpdate(
            req.params.id, {text : req.body.text}, {new : true}
        )
        return res.status(200).json({msg : "comment updated",updatedComment} )
    }
    catch(err){
        return res.status(500).json({msg : "error updating comment"})
    }
})

// Delete Comment
router.delete("/:id", verifyToken, async(req,res)=>{
    try{
        await CommentModel.findByIdAndDelete(req.params.id)

        return res.status(200).json({msg : "comment deleted"})
    }
    catch(err){
        return res.status(500).json({msg : "error deleting comment"})
    }
})

export default router