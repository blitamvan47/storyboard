import React from 'react';
import { Scene } from '../types';

interface SceneCardProps {
  scene: Scene;
  sceneNumber: number;
}

const ImagePlaceholder: React.FC = () => (
    <div className="w-full h-full bg-dark-700 flex items-center justify-center">
        <div className="flex flex-col items-center text-gray-400">
            <svg className="w-10 h-10 animate-spin text-primary" xmlns="http://www.w3.org/2000/svg" fill="none"
                 viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="mt-3 text-sm font-medium">Generating Image...</span>
        </div>
    </div>
);

const DownloadIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);


const SceneCard: React.FC<SceneCardProps> = ({ scene, sceneNumber }) => {
  const handleDownload = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (!scene.imageUrl) return;

    const link = document.createElement('a');
    link.href = scene.imageUrl;
    link.download = `storyboard-scene-${sceneNumber}.jpeg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className="bg-dark-800 rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform transform hover:scale-[1.02] duration-300">
      <div className="w-full aspect-video overflow-hidden relative group">
        {scene.imageUrl ? (
          <>
            <img src={scene.imageUrl} alt={scene.description} className="w-full h-full object-cover" />
            <button
              onClick={handleDownload}
              aria-label={`Download image for Scene ${sceneNumber}`}
              title="Download Image"
              className="absolute top-3 right-3 bg-black bg-opacity-50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-300 ease-in-out hover:bg-opacity-75 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <DownloadIcon className="w-5 h-5" />
            </button>
          </>
        ) : (
          <ImagePlaceholder />
        )}
      </div>
      <div className="p-5 flex-grow">
        <h3 className="text-lg font-bold text-primary mb-2">Scene {sceneNumber}</h3>
        <p className="text-gray-300 text-base">{scene.description}</p>
      </div>
    </div>
  );
};

export default SceneCard;
