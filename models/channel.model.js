import mongoose from "mongoose"

const channelSchema = new mongoose.Schema({

    channelName:{
        type:String,
        required:true
    },

    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    description:{
        type:String
    },

    channelBanner:{
        type:String,
        default:"https://via.placeholder.com/1200x300"
    },

    subscribers:{
        type:Number,
        default:0
    },

    videos:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref:"Video"
        }
    ]

},{timestamps:true})


const ChannelModel = mongoose.model("Channel",channelSchema)

export default ChannelModel