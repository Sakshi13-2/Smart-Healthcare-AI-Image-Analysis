
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
            </svg>
            <h1 className="text-3xl font-bold leading-tight text-gray-900">
                Smart Healthcare: AI Image Analysis
            </h1>
        </div>
        <p className="mt-2 text-md text-gray-500">
          Upload an X-Ray or MRI scan to get an AI-powered analysis for potential anomalies.
        </p>
      </div>
    </header>
  );
};

export default Header;
