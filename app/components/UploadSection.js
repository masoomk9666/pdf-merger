'use client';

import { useRef, useState } from 'react';

export default function UploadSection({ onFilesSelected }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    onFilesSelected(files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    onFilesSelected(files);
  };

  return (
    <div
      className={`glass-card border-3 border-dashed rounded-2xl p-8 md:p-12 text-center transition-all duration-300 mb-10 ${
        isDragging 
          ? 'border-blue-500 bg-blue-500/10 neon-glow' 
          : 'border-blue-400/30 hover:border-blue-400/50'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        accept=".pdf"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />
      
      <div className="flex flex-col items-center gap-6">
        <div className={`w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center transition-transform duration-300 hover:scale-110 ${
          isDragging ? 'animate-pulse-glow' : ''
        }`}>
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>
        
        <div>
          <h3 className="text-2xl font-bold mb-2 text-white">
            {isDragging ? 'Drop PDFs Here!' : 'Drag & Drop or Click to Upload'}
          </h3>
          <p className="text-gray-400">
            Supports multiple PDF files • Secure • 100% free
          </p>
          <p className="text-sm text-gray-500 mt-2">
            No file size limits • Unlimited merging • Browser-based processing
          </p>
        </div>
        
        <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105">
          Browse PDF Files
        </button>
      </div>
    </div>
  );
}