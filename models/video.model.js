import mongoose from "mongoose"

const videoSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    description:{
        type:String
    },

    videoUrl:{
        type:String,
        required:true
    },

    thumbnailUrl:{
        type:String
    },

    uploader:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    channelId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Channel"
    },

    category:{
        type:String
    },

    views:{
        type:Number,
        default:0
    },

    likes:{
        type:Number,
        default:0
    },

    dislikes:{
        type:Number,
        default:0
    }

},{timestamps:true})


const VideoModel = mongoose.model("Video",videoSchema)

export default VideoModel