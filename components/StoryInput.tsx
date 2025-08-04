
import React, { useState } from 'react';

interface StoryInputProps {
  onGenerate: (story: string) => void;
  isLoading: boolean;
}

const WandIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 2v2m0 14v2m-7.07-7.07l1.41-1.41m11.32 0l-1.41-1.41m-9.9 9.9l1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
);

const StoryInput: React.FC<StoryInputProps> = ({ onGenerate, isLoading }) => {
  const [story, setStory] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (story.trim()) {
      onGenerate(story);
    }
  };

  return (
    <div className="mb-8 p-6 bg-dark-800 rounded-lg shadow-xl">
      <form onSubmit={handleSubmit}>
        <label htmlFor="story-input" className="block text-lg font-medium text-gray-200 mb-2">
          Enter Your Story
        </label>
        <textarea
          id="story-input"
          value={story}
          onChange={(e) => setStory(e.target.value)}
          placeholder="A young wizard discovers an ancient, dusty spellbook in a forgotten library. As she opens it, magical symbols glow and swirl around her. She masters her first spell, causing a broom to dance. Filled with newfound confidence, she sets off on an adventure."
          className="w-full h-48 p-4 bg-dark-900 border border-dark-700 rounded-md text-gray-200 focus:ring-2 focus:ring-primary focus:border-primary transition duration-200 ease-in-out"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !story.trim()}
          className="mt-4 w-full md:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-primary-content bg-primary hover:bg-primary-focus focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-800 focus:ring-primary disabled:bg-dark-700 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-300"
        >
          {isLoading ? (
            'Generating...'
          ) : (
            <>
              <WandIcon className="w-5 h-5 mr-2 -ml-1" />
              Generate Storyboard
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default StoryInput;
