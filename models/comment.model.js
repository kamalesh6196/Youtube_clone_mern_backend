import mongoose from "mongoose"

const commentSchema = new mongoose.Schema({
    videoId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Video"
    },
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    text : {
        type : String,
        required : true
    }
}, {timestamps : true})

const CommentModel = mongoose.model("Comment", commentSchema)

export default CommentModel