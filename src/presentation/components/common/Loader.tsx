// A simple, centered component to indicate loading state.
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div style={{outline: "1px solid red", }} className="flex flex-col items-center justify-center bg-white rounded-lg h-full w-full  mx-auto fixed inset-0 z-50 bg-gray-900 bg-opacity-70">
      <div className="flex space-x-2 animate-pulse">
        {/* Simple dot spinner using Tailwind CSS */}
        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
        <div className="w-4 h-4 bg-blue-500 rounded-full opacity-75"></div>
        <div className="w-4 h-4 bg-blue-500 rounded-full opacity-50"></div>
      </div>
      <p className="text-lg font-medium text-gray-700">Loading Data...</p>
    </div>
  );
};

export default Loader;