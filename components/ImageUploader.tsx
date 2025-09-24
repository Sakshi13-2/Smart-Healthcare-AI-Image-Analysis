
import React, { useState, useCallback, useRef } from 'react';
import type { ImageFile } from '../types';

interface ImageUploaderProps {
  onAnalyze: (imageFile: ImageFile) => void;
  isLoading: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onAnalyze, isLoading }) => {
  const [image, setImage] = useState<ImageFile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };
  
  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (PNG, JPG, etc.).');
      setImage(null);
      return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      setImage({
        file,
        base64: base64String,
        mimeType: file.type,
      });
    };
    reader.onerror = () => {
      setError('Failed to read the file.');
      setImage(null);
    };
    reader.readAsDataURL(file);
  }

  const handleAnalyzeClick = useCallback(() => {
    if (image && !isLoading) {
      onAnalyze(image);
    }
  }, [image, isLoading, onAnalyze]);

  const handleUploadAreaClick = () => {
    fileInputRef.current?.click();
  };

  const handleClearImage = () => {
    setImage(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {!image ? (
        <div 
          className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-blue-500 transition-colors"
          onClick={handleUploadAreaClick}
        >
          <div className="space-y-1 text-center">
             <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 4v.01M28 8L36 16m0 0v8m0-8h-8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="flex text-sm text-gray-600">
              <p className="pl-1">Upload a file or drag and drop</p>
            </div>
            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
          </div>
          <input ref={fileInputRef} id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
        </div>
      ) : (
        <div className="mt-4 p-4 border rounded-lg shadow-sm bg-white">
          <h3 className="text-lg font-medium text-gray-900">Image Preview</h3>
          <div className="mt-2 relative">
            <img src={URL.createObjectURL(image.file)} alt="Preview" className="w-full h-auto rounded-md object-contain max-h-96" />
            <button
                onClick={handleClearImage}
                className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-md hover:bg-gray-100 transition-colors"
                aria-label="Remove image"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-2 truncate">{image.file.name}</p>
        </div>
      )}
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={handleAnalyzeClick}
          disabled={!image || isLoading}
          className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all"
        >
          {isLoading ? 'Analyzing...' : 'Analyze Image'}
        </button>
      </div>
    </div>
  );
};

export default ImageUploader;
