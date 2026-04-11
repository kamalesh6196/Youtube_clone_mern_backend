import mongoose from "mongoose";

const connectDB = async ()=>{
     try{
        // creating mongodb connection 
        await mongoose.connect(process.env.MONGO_URL)
        console.log("mongoDB connected")
     }
     catch(err){
        console.log(err)
     }
}

export default connectDB