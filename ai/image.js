import { generateWithGeminiImage } from "./geminiImage.js";
import { generateWithFlux } from "./flux.js";

export async function generateImage(prompt, premium) {

    if (premium) {

        return await generateWithFlux(prompt);

    }

    return await generateWithGeminiImage(prompt);

}