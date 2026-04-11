import mongoose, { mongo } from "mongoose";

const channelSchema = new mongoose.Schema({
    channelName : {
        type : String,
        required : true
    },
    owner : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    description : {
        type : String
    },
    channelBanner : {
        type : String,
        default : "https://via.placeholder.com/1200x300"
    },
    subscribers :{
        type : Number,
        default : 0
    },
    video : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : video
        }
    ]
},{timestamps : true})