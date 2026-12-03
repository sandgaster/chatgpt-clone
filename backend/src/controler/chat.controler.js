
import main from "../index.js";
import ChatHistory from "../model/chatHistory.js";

const chatController = async (req, res) => {
    try {
        const { id, message } = req.body;

        if (!id || !message?.trim()) {
            return res.status(400).json({
                error: "User ID and message are required"
            });
        }

        // Find existing conversation
        let chatHistory = await ChatHistory.findOne({
            userId: id
        });

        // Create history if user does not exist
        if (!chatHistory) {
            chatHistory = await ChatHistory.create({
                userId: id,
                messages: []
            });
        }

        
        chatHistory.messages.push({
            role: "user",
            content: message
        });

        
        const reply = await main(chatHistory.messages);

        // Save Gemini response
        chatHistory.messages.push({
            role: "assistant",
            content: reply
        });

        await chatHistory.save();

        return res.status(200).json({
            reply,
            history: chatHistory.messages
        });

    } catch (error) {
        console.error("Chat Controller Error:", error);

        return res.status(500).json({
            error: error.message
        });
    }
};

export default chatController;
