import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({

apiKey:process.env.GEMINI_API_KEY

});

export async function generateLogoImage(conversation){

/* STEP 1
Gemini reads the WHOLE startup conversation
and creates a professional logo prompt.
*/

const promptResponse = await ai.models.generateContent({

model:"gemini-2.5-flash",

contents:`

You are an award winning brand designer.

Read the COMPLETE startup conversation below.

${conversation}

Your job is:

1. Understand the startup.

2. Understand the business name.

3. Understand industry.

4. Understand target audience.

5. Understand colors if mentioned.

6. Understand branding style.

7. Create ONE professional prompt for an AI logo generator.

Rules:

- Flat vector logo

- Premium

- Modern

- Clean

- No mockup

- No business card

- No background scene

- Transparent background

- Centered icon

- High quality

- SVG style

- Professional branding

Return ONLY the prompt.

`

});

const logoPrompt =

promptResponse.text.trim();

console.log("Generated Prompt");

console.log(logoPrompt);

/* STEP 2
Generate logo
*/

const imageResponse =

await ai.models.generateImages({

model:"imagen-3.0-generate-002",

prompt:logoPrompt,

config:{

numberOfImages:1

}

});

return{

image:imageResponse.generatedImages[0],

logoPrompt

};

}