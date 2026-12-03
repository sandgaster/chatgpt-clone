
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

if (!process.env.GOOGLE_GEMINI_API_KEY) {
    throw new Error("Gemini API key is missing in .env");
}

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEMINI_API_KEY
});

async function main(message) {
    try {
        const interaction = await ai.interactions.create({
            model: "gemini-3.5-flash-lite",
            input: message,
        });

        return interaction.output_text;

    } catch (error) {
        console.error("Gemini API Error:", error.message);
        throw error;
    }
}

export default main;
