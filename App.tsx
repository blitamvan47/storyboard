
import React, { useState, useCallback } from 'react';
import { Scene } from './types';
import { generateSceneDescriptions, generateImageForScene } from './services/geminiService';
import Header from './components/Header';
import StoryInput from './components/StoryInput';
import Storyboard from './components/Storyboard';
import Loader from './components/Loader';
import ErrorDisplay from './components/ErrorDisplay';

const App: React.FC = () => {
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (story: string) => {
    setIsLoading(true);
    setError(null);
    setScenes([]);

    try {
      setLoadingMessage('Analyzing story and creating scenes...');
      const parsedScenes = await generateSceneDescriptions(story);

      if (!parsedScenes || parsedScenes.length === 0) {
        throw new Error("The AI could not generate any scenes from the story. Please try rephrasing it.");
      }
      
      const initialScenes = parsedScenes.map((scene, index) => ({
        ...scene,
        id: `${Date.now()}-${index}`,
        imageUrl: null,
      }));
      setScenes(initialScenes);

      for (let i = 0; i < initialScenes.length; i++) {
        const scene = initialScenes[i];
        setLoadingMessage(`Generating image for scene ${i + 1} of ${initialScenes.length}...`);
        
        const imageUrl = await generateImageForScene(scene.imagePrompt);
        setScenes(currentScenes =>
          currentScenes.map(s => (s.id === scene.id ? { ...s, imageUrl } : s))
        );
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, []);

  return (
    <div className="min-h-screen bg-dark-900 text-dark-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <StoryInput onGenerate={handleGenerate} isLoading={isLoading} />
        {error && <ErrorDisplay message={error} />}
        {isLoading && <Loader message={loadingMessage} />}
        {scenes.length > 0 && <Storyboard scenes={scenes} />}
        {!isLoading && scenes.length === 0 && !error && (
            <div className="text-center py-16 px-4">
                <h2 className="text-2xl font-bold text-gray-300 mb-4">Welcome to the AI Storyboard Generator</h2>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                    Write your story or script in the box above. The AI will automatically identify 4 key moments and generate a visual storyboard. Click "Generate Storyboard" and watch your vision come to life.
                </p>
            </div>
        )}
      </main>
    </div>
  );
};

export default App;
