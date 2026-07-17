import { generateStartup } from "../ai/provider.js";

export default async function handler(req, res) {

    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method Not Allowed"
        });
    }

    try {

        const { messages } = req.body;

        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({
                error: "Messages are required."
            });
        }

        const conversation = messages
            .map(msg => `${msg.role}: ${msg.content}`)
            .join("\n\n");

        const isFirstMessage = messages.length === 1;

        const firstText = messages[0].content.trim().toLowerCase();

if (
    isFirstMessage &&
    ["hi","hello","hey","hii","yo","hola"].includes(firstText)
) {

    return res.status(200).json({

        reply: `# 👋 Welcome to LaunchMate AI

I'm your AI startup co-founder.

Tell me your startup idea.

### Examples

• Coffee Brand

• Clothing Brand

• AI SaaS

• Delivery App

• Fitness Startup

Once you tell me your idea, I'll help you build it 🚀`

    });

}
        const prompt = isFirstMessage
? `
You are LaunchMate AI, an expert startup co-founder.

The user has just shared a startup idea.

Generate ONLY the following sections.

# 🚀 Business Name
Give 5 unique names.

# 💬 Slogan
Give 3 slogans.

# 📝 Business Description

# 🎯 Target Audience

# 💰 Revenue Model

# 🚀 Next Steps

Tell the user they can continue with:

• 🎨 Branding
• 🌐 Landing Page
• 📦 Packaging
• 📈 Marketing Plan
• 💼 Pitch Deck
• 💵 Financial Plan

Startup Idea:

${conversation}
`
: `
You are LaunchMate AI.

Continue the SAME startup conversation.

Rules:

- Never change the startup.
- Improve only what the user asks.
- If they ask for Branding, generate branding.
- If they ask for Marketing, generate marketing.
- If they ask for Packaging, generate packaging.
- If they ask for Landing Page, generate only the landing page.
- If they ask unrelated questions, politely say LaunchMate AI is for startups only.

Conversation:

${conversation}
`;

        const reply = await generateStartup(prompt);

        return res.status(200).json({
            reply
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            error: "AI is temporarily unavailable."
        });

    }

}