import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

console.log("API KEY:", process.env.GEMINI_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { idea } = req.body;

    const prompt = `
You are a professional startup consultant.

The business idea is: ${idea}

Return ONLY in the following format.

# 🚀 Business Name
(Give 5 unique names)

# 💬 Slogans
(Give 3 slogans)

# 🌐 Domain Ideas
(Give 5 domains)

# 🎯 Target Audience
(List in bullet points)

# 📝 Business Description
(One short paragraph)

# 💰 Revenue Ideas
(List in bullet points)

# 📈 Marketing Plan
(List 10 practical marketing ideas)

# 🎨 Brand Colors
(Suggest primary, secondary and accent colors)

# 📱 Social Media Username Ideas
(Give 5 username ideas)

# 📧 Professional Email
(Suggest one email format)

Do not write introductions.
Do not write conclusions.
Return only the sections above.
`;

    let response;

for (let i = 0; i < 3; i++) {

    try {

        response = await ai.models.generateContent({

            model: "gemini-2.5-flash-lite",

            contents: prompt,

        });

        break;

    } catch (e) {

        if (i === 2) throw e;

        await new Promise(r => setTimeout(r, 3000));

    }

}

    res.status(200).json({
      text: response.text,
    });

  } catch (err) {

    console.error(err);

    if (err.status === 503) {

        return res.status(200).json({
            text: `⚠️ Gemini AI is currently very busy.

Please wait 10-20 seconds and press Generate again.

Your website is working perfectly.`
        });

    }

    res.status(200).json({
        text: "❌ Something went wrong. Please try again."
    });

}
}