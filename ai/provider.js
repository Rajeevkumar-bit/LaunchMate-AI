import { generateWithOpenRouter } from "./openrouter.js";

export async function generateStartup(prompt) {

    try {

        return await generateWithOpenRouter(prompt);

    } catch (err) {

        console.error("OpenRouter Error:", err.response?.data || err.message);

        throw err;

    }

}