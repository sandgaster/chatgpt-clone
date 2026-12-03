
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

if (!process.env.GOOGLE_GEMINI_API_KEY) {
    throw new Error("Gemini API key is missing in .env");
}

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEMINI_API_KEY
});

async function main(messages) {
    try {
        
        const history = messages.map((msg) => ({
            type: msg.role === "assistant"
                ? "model_output"
                : "user_input",

            content: [
                {
                    type: "text",
                    text: msg.content
                }
            ]
        }));

        // Send complete conversation history
        const interaction = await ai.interactions.create({
            model: "gemini-3.5-flash-lite",
            store: false,
            input: history
        });

        return interaction.output_text;

    } catch (error) {
        console.error("Gemini API Error:", error.message);
        throw error;
    }
}

export default main;
