'use client';

export default function LoadingOverlay({ isVisible }) {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center">
      <div className="relative">
        {/* Outer ring */}
        <div className="w-32 h-32 rounded-full border-4 border-transparent border-t-blue-500 border-r-cyan-500 animate-spin"></div>
        
        {/* Inner ring */}
        <div className="absolute top-8 left-8 w-16 h-16 rounded-full border-4 border-transparent border-b-blue-400 border-l-cyan-400 animate-spin-reverse"></div>
        
        {/* Center */}
        <div className="absolute top-12 left-12 w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 animate-pulse"></div>
      </div>
      
      <div className="mt-8 text-center">
        <h3 className="text-2xl font-bold mb-2 gradient-text">Merging Your PDFs</h3>
        <p className="text-gray-400">Processing files and creating merged document...</p>
        
        <div className="mt-6 grid grid-cols-3 gap-2 max-w-md">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse"
              style={{ animationDelay: `${i * 0.1}s` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}