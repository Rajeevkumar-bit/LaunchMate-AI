import axios from "axios";

export async function generateWithOpenRouter(prompt) {

    const response = await axios.post(

        "https://openrouter.ai/api/v1/chat/completions",

        {

            model: "deepseek/deepseek-chat-v3-0324",

            messages: [

                {
                    role: "user",
                    content: prompt
                }

            ],

            max_tokens: 2048,
            temperature: 0.7

        },

        {

            headers: {

                Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,

                "Content-Type": "application/json"

            }

        }

    );

    return response.data.choices[0].message.content;

}