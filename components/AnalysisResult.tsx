
import React from 'react';

interface AnalysisResultProps {
  result: string;
}

// A simple parser to format the text response into styled components
const FormattedResult: React.FC<{ text: string }> = ({ text }) => {
    const lines = text.split('\n').filter(line => line.trim() !== '');
    
    return (
        <div className="space-y-4 text-slate-700">
            {lines.map((line, index) => {
                if (line.startsWith('### ')) {
                    return <h2 key={index} className="text-2xl font-bold text-slate-800 border-b pb-2">{line.replace('### ', '')}</h2>;
                }
                if (line.startsWith('**') && line.endsWith('**')) {
                    const sectionTitle = line.replace(/\*\*/g, '');
                    return <h3 key={index} className="text-xl font-semibold text-slate-800 mt-4">{sectionTitle}</h3>
                }
                return <p key={index} className="text-base leading-relaxed">{line}</p>;
            })}
        </div>
    );
};

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result }) => {
  return (
    <div className="mt-8 w-full bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Analysis Report</h2>
      <div className="prose prose-slate max-w-none">
        <FormattedResult text={result} />
      </div>
    </div>
  );
};

export default AnalysisResult;
