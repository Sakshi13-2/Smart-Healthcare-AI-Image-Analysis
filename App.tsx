
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import Loader from './components/Loader';
import AnalysisResult from './components/AnalysisResult';
import Disclaimer from './components/Disclaimer';
import { analyzeMedicalImage } from './services/geminiService';
import type { ImageFile } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async (imageFile: ImageFile) => {
    setIsLoading(true);
    setAnalysisResult(null);
    setError(null);

    try {
      const result = await analyzeMedicalImage(imageFile.base64, imageFile.mimeType);
      setAnalysisResult(result);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-xl font-semibold text-center text-gray-800 mb-4">Upload Medical Image</h2>
            <p className="text-center text-gray-500 mb-6">Select an X-Ray or MRI scan from your device to begin the analysis.</p>
            <ImageUploader onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>
        
        <div className="mt-8">
            {isLoading && <Loader />}
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative" role="alert">
                    <strong className="font-bold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            )}
            {analysisResult && <AnalysisResult result={analysisResult} />}
        </div>
        <Disclaimer />
      </main>
      <footer className="text-center py-6 text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} Smart Healthcare AI. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default App;
