import mongoose from "mongoose";



function connectDB() {
    try{
        mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB connected successfully");

    }
    catch(error){
        console.error("MongoDB connection error:", error.message);
        process.exit(1);
    }   

}

export default connectDB;