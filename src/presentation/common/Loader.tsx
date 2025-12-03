// A simple, centered component to indicate loading state.
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white rounded-lg m-8 w-full max-w-xs mx-auto fixed inset-0 z-50 bg-gray-900 bg-opacity-70">
      <div className="flex space-x-2 animate-pulse">
        {/* Simple dot spinner using Tailwind CSS */}
        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
        <div className="w-4 h-4 bg-blue-500 rounded-full opacity-75"></div>
        <div className="w-4 h-4 bg-blue-500 rounded-full opacity-50"></div>
      </div>
      <p className="mt-4 text-lg font-medium text-gray-700">Loading Data...</p>
    </div>
  );
};

export default Loader;