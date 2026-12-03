
import main from "../index.js";
import ChatHistory from "../model/chatHistory.js";

const chatController = async (req, res) => {
    try {
        const { id, message } = req.body;

        // Find user history
        let chatHistory = await ChatHistory.findOne({
            userId: id
        });

        if (chatHistory) {
            // User exists: update existing history
            await ChatHistory.updateOne(
                { userId: id },
                {
                    $push: {
                        message: message
                    }
                }
            );

            await chatHistory.save();

        } else {
            // User does not exist: create new history
            chatHistory = await ChatHistory.create({
                userId: id,
                messages: [{
                    message: message
                }]
            });
        }

        // Generate AI response
        const reply = await main(message);

        // // Save AI response in same history
        // chatHistory.messages.push({
        //     role: "assistant",
        //     message: reply
        // });

        // await chatHistory.save();

        return res.status(200).json({
            reply
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: error.message
        });
    }
};

export default chatController;
