
import React from 'react';

interface LoaderProps {
  message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="fixed inset-0 bg-dark-900 bg-opacity-75 flex flex-col items-center justify-center z-50">
      <div className="flex flex-col items-center bg-dark-800 p-8 rounded-lg shadow-2xl">
        <svg className="w-16 h-16 animate-spin text-primary" xmlns="http://www.w3.org/2000/svg" fill="none"
             viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-white text-lg font-semibold mt-4">{message}</p>
      </div>
    </div>
  );
};

export default Loader;
