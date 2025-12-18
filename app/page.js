'use client';

import { useState, useEffect } from 'react';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import FileList from './components/FileList';
import SettingsPanel from './components/SettingsPanel';
import LoadingOverlay from './components/LoadingOverlay';
import HowToUse from './components/HowToUse';
import WhyUse from './components/WhyUse';
import Footer from './components/Footer';
import { PDFMerger } from './utils/pdfMerger';

export default function Home() {
  const [files, setFiles] = useState([]);
  const [isMerging, setIsMerging] = useState(false);
  const [mergeProgress, setMergeProgress] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFilesSelected = async (selectedFiles) => {
    try {
      setError('');
      const validFiles = await PDFMerger.processFiles(selectedFiles);
      
      // Check for duplicates in existing files
      const newFiles = validFiles.filter(newFile => 
        !files.some(existingFile => 
          existingFile.name === newFile.name && 
          existingFile.size === newFile.size
        )
      );
      
      if (newFiles.length > 0) {
        setFiles(prev => [...prev, ...newFiles]);
        setSuccess(`Added ${newFiles.length} PDF${newFiles.length !== 1 ? 's' : ''}`);
        setTimeout(() => setSuccess(''), 3000);
      } else if (validFiles.length > 0) {
        setError('Some files were duplicates and not added');
        setTimeout(() => setError(''), 3000);
      }
    } catch (err) {
      setError('Failed to process files. Please try again.');
      console.error(err);
    }
  };

  const handleRemoveFile = (index, clearAll = false) => {
    if (clearAll) {
      setFiles([]);
    } else if (index !== null) {
      setFiles(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleMoveUp = (index) => {
    if (index > 0) {
      const newFiles = [...files];
      [newFiles[index], newFiles[index - 1]] = [newFiles[index - 1], newFiles[index]];
      setFiles(newFiles);
    }
  };

  const handleMoveDown = (index) => {
    if (index < files.length - 1) {
      const newFiles = [...files];
      [newFiles[index], newFiles[index + 1]] = [newFiles[index + 1], newFiles[index]];
      setFiles(newFiles);
    }
  };

  const handleMerge = async (settings) => {
    if (files.length < 2) {
      setError('Please add at least 2 PDF files to merge');
      setTimeout(() => setError(''), 3000);
      return;
    }

    setIsMerging(true);
    setMergeProgress(0);
    setError('');
    setSuccess('');

    try {
      console.log('Starting merge with settings:', settings);
      console.log('Number of files:', files.length);
      
      await PDFMerger.mergePDFs(files, settings, (progress) => {
        console.log('Merge progress:', progress);
        setMergeProgress(progress);
      });
      
      setSuccess('PDFs merged successfully!');
      setTimeout(() => setSuccess(''), 5000);
      
    } catch (err) {
      console.error('Detailed Merge Error:', {
        message: err.message,
        stack: err.stack,
        name: err.name
      });
      
      // More specific error messages
      if (err.message.includes('corrupted') || err.message.includes('invalid')) {
        setError('One or more PDF files may be corrupted. Please check and try again.');
      } else if (err.message.includes('encrypted')) {
        setError('Cannot merge encrypted PDFs. Please remove password protection first.');
      } else if (err.message.includes('memory')) {
        setError('File too large. Try with smaller PDFs or fewer files.');
      } else {
        setError('Failed to merge PDFs. Please try again with different files.');
      }
      
      setTimeout(() => setError(''), 5000);
    } finally {
      setIsMerging(false);
      setMergeProgress(0);
    }
  };

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError('');
        setSuccess('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-gray-900">
      {/* Toast Notifications */}
      {error && (
        <div className="fixed top-4 right-4 z-50 bg-red-500/90 text-white px-6 py-3 rounded-lg shadow-lg animate-slide-in flex items-center gap-3">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="fixed top-4 right-4 z-50 bg-green-500/90 text-white px-6 py-3 rounded-lg shadow-lg animate-slide-in flex items-center gap-3">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span>{success}</span>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Header />
        
        <div className="max-w-6xl mx-auto">
          <UploadSection onFilesSelected={handleFilesSelected} />
          <FileList 
            files={files} 
            onRemoveFile={handleRemoveFile}
            onMoveUp={handleMoveUp}
            onMoveDown={handleMoveDown}
          />
          <SettingsPanel 
            onMerge={handleMerge} 
            isMerging={isMerging} 
            progress={mergeProgress}
            filesCount={files.length}
          />
        </div>
      </div>

      <HowToUse />
      <WhyUse />
      <Footer />
      <LoadingOverlay isVisible={isMerging} />
    </div>
  );
}