
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin border-t-transparent"></div>
      <p className="mt-4 text-slate-600 font-medium">AI is analyzing the image, please wait...</p>
      <p className="mt-2 text-sm text-slate-500">This may take a moment.</p>
    </div>
  );
};

export default Loader;
