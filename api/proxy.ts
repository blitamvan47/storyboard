
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
// Platform seperti Vercel akan menyediakan tipe ini secara global atau melalui @vercel/node
import type { IncomingMessage, ServerResponse } from 'http';

// Inisialisasi klien AI dengan kunci dari environment variables server
if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set on the server");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Fungsi untuk menangani permintaan POST
async function handler(req: IncomingMessage, res: ServerResponse) {
    if (req.method !== 'POST') {
        res.statusCode = 405; // Method Not Allowed
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ message: 'Only POST method is allowed' }));
        return;
    }

    let body = '';
    req.on('data', chunk => {
        body += chunk.toString();
    });

    req.on('end', async () => {
        try {
            const { action, story, imagePrompt } = JSON.parse(body);

            if (action === 'generate_scenes') {
                if (!story) throw new Error("Story is required for generating scenes.");
                
                const prompt = `
                    Analyze the following story and break it down into exactly 4 key scenes that summarize the narrative arc (e.g., introduction, rising action, climax, resolution).
                    For each of the 4 scenes, provide a short, one-sentence description of the action and a detailed, visually descriptive prompt suitable for an image generation AI. The image prompt should be in English and describe a single, clear moment in time, focusing on visual details.
                    Story: ${story}
                `;
                
                const response = await ai.models.generateContent({
                    model: "gemini-2.5-flash",
                    contents: prompt,
                    config: {
                        responseMimeType: "application/json",
                        responseSchema: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    description: { type: Type.STRING },
                                    imagePrompt: { type: Type.STRING },
                                },
                                required: ["description", "imagePrompt"],
                            },
                        },
                    },
                });

                const scenes = JSON.parse(response.text.trim());
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ scenes }));

            } else if (action === 'generate_image') {
                if (!imagePrompt) throw new Error("Image prompt is required for generating an image.");

                const response = await ai.models.generateImages({
                    model: 'imagen-3.0-generate-002',
                    prompt: imagePrompt,
                    config: {
                        numberOfImages: 1,
                        outputMimeType: 'image/jpeg',
                        aspectRatio: '16:9',
                    },
                });

                if (!response.generatedImages || response.generatedImages.length === 0) {
                    throw new Error("AI did not return an image.");
                }
                const imageUrl = `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ imageUrl }));

            } else {
                throw new Error("Invalid action specified.");
            }
        } catch (error) {
            console.error("Error in API proxy:", error);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            const errorMessage = error instanceof Error ? error.message : "An internal server error occurred.";
            res.end(JSON.stringify({ message: errorMessage }));
        }
    });
}

export default handler;
