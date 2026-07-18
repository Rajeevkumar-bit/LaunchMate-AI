import { generateStartup } from "../ai/provider.js";

export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method Not Allowed",
    });
  }

  try {

    const {
idea,
type="startup",
style="Modern",
color="Blue",
creativity="Balanced"
}=req.body;

  let prompt="";

switch(type){

case "startup":

prompt=`

You are an expert startup consultant.

Generate a COMPLETE startup report.

Idea:
${idea}

Include:

1. Startup Name
2. Tagline
3. Business Description
4. Target Audience
5. Problem Solved
6. Solution
7. Revenue Model
8. Marketing Strategy
9. Competitor Analysis
10. SWOT Analysis
11. MVP Features
12. Pricing
13. Growth Plan
14. Investor Pitch
15. Social Media Ideas
16. Logo Concept
17. Brand Colors

Format beautifully using Markdown.

`;

break;

case "website":

prompt=`

You are a professional frontend developer.

Generate ONE COMPLETE HTML FILE.

Requirements:

Startup:

${idea}

Theme:

${style}

Primary Color:

${color}

Requirements:

• Modern Landing Page

• Responsive

• Hero Section

• Features

• Pricing

• Testimonials

• CTA

• Footer

Rules:

Return ONLY HTML.

Do not explain anything.

Include internal CSS.

No Markdown.

No \`\`\`.

`;

break;

default:

prompt=`

Generate a startup idea for:

${idea}

`;

}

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