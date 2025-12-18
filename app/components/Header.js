export default function Header() {
  return (
    <header className="text-center mb-10">
      <div className="inline-block mb-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg animate-float">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
      </div>
      
      <h4 className="text-lg font-semibold text-cyan-400 mb-2">Engineer Saad Tool</h4>
      <h1 className="text-4xl md:text-5xl font-bold mb-3 gradient-text">
        Merge PDF Online Free – Combine Your Documents Easily
      </h1>
      <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
        Merge PDF Online Free – Fast, Secure PDF Combiner | The Craft Universe
      </p>
    </header>
  );
}