
import React from 'react';
import { Scene } from '../types';
import SceneCard from './SceneCard';

interface StoryboardProps {
  scenes: Scene[];
}

const Storyboard: React.FC<StoryboardProps> = ({ scenes }) => {
  return (
    <div className="mt-12">
      <h2 className="text-3xl font-bold text-white mb-6 pb-2 border-b-2 border-dark-700">Your Storyboard</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {scenes.map((scene, index) => (
          <SceneCard key={scene.id} scene={scene} sceneNumber={index + 1} />
        ))}
      </div>
    </div>
  );
};

export default Storyboard;
