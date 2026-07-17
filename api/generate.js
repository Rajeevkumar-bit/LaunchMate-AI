import { generateStartup } from "../ai/provider.js";

export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method Not Allowed",
    });
  }

  try {

    const { idea } = req.body;

    const prompt = `
You are a world-class startup consultant.

The startup idea is:

${idea}

Generate a COMPLETE startup launch kit.

# 🚀 Business Name
Give 5 unique business names.

# 💬 Slogans
Give 5 catchy slogans.

# 🌐 Domain Ideas
Give 10 available-looking domain ideas.

# 🎯 Target Audience

# 📝 Business Description

# 💰 Revenue Model

# 📈 Marketing Plan

# 🎨 Brand Colors
Suggest Primary, Secondary and Accent colors with HEX codes.

# 🎨 Logo Design Brief
Generate:
- Logo Style
- Icon Concept
- Shape
- Typography
- Color Usage
- Background
- Design Explanation

# 🖼️ Image Generation Prompt
Write one professional prompt for a premium startup logo.

# 📱 Social Media Usernames

# 📧 Professional Email

# 🏆 Competitor Ideas

# ⚡ SWOT Analysis

# 💡 Unique Selling Proposition

# 📦 MVP Features

# 📅 30-Day Launch Plan

# 📢 Instagram Bio

# 🐦 Twitter/X Bio

# 💼 LinkedIn Bio

# 📸 10 Instagram Post Ideas

# 📢 Marketing Hashtags

# 🎤 30-Second Elevator Pitch

Return everything in clean Markdown.
`;

    const text = await generateStartup(prompt);

    res.status(200).json({
      text
    });

  } catch (err) {

    console.error(err);

    let message =
        "Our AI servers are currently busy.\nPlease try again in a few moments.";

    if (err.status === 429) {

        message =
            "Daily AI limit reached.\nPlease try again tomorrow.";

    }

    res.status(500).json({

        error: message

    });

}

}