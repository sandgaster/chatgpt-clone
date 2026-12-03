import mongoose from "mongoose";

const chatHistorySchema = new mongoose.Schema({
    userId: {
        type: String,
    },
    message: [
        {
            type: String
        }
    ]
}, { timestamps: true });

const ChatHistory = mongoose.model("ChatHistory", chatHistorySchema);
export default ChatHistory;