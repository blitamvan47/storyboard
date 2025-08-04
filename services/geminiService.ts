
import type { Scene } from '../types';

interface SceneDescription {
    description: string;
    imagePrompt: string;
}

async function handleApiResponse(response: Response) {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred.' }));
        throw new Error(errorData.message || `API request failed with status ${response.status}`);
    }
    return response.json();
}

export async function generateSceneDescriptions(story: string): Promise<SceneDescription[]> {
    const response = await fetch('/api/proxy', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'generate_scenes', story }),
    });
    const data = await handleApiResponse(response);
    return data.scenes as SceneDescription[];
}

export async function generateImageForScene(prompt: string): Promise<string> {
    const response = await fetch('/api/proxy', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'generate_image', imagePrompt: prompt }),
    });
    const data = await handleApiResponse(response);
    return data.imageUrl;
}
