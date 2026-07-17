import axios from "axios";

export async function generateWithFlux(prompt) {

    const response = await axios.post(

        "https://openrouter.ai/api/v1/chat/completions",

        {
            model: "black-forest-labs/flux-2-pro",

            messages: [
                {
                    role: "user",
                    content:
                        "Generate a professional startup logo. " + prompt
                }
            ]
        },

        {
            headers: {
                Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "http://localhost:3000",
                "X-Title": "LaunchMate AI"
            }
        }

    );

    return response.data;

}