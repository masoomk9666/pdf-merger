export default function HowToUse() {
  const steps = [
    {
      number: 1,
      icon: '📁',
      title: 'Upload PDFs',
      description: 'Drag & drop or click to upload your PDF files. You can select multiple files at once.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      number: 2,
      icon: '⚙️',
      title: 'Arrange & Customize',
      description: 'Reorder files, set page order, compression level, and specify page ranges if needed.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      number: 3,
      icon: '🔄',
      title: 'Merge & Download',
      description: 'Click merge to combine all PDFs into one file. Download instantly with one click.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            How to Merge PDFs in 3 Easy Steps
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Combine multiple PDF documents into one unified file with our free online tool
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-8 hover:transform hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-2xl`}>
                  {step.icon}
                </div>
                <div className="text-4xl font-bold text-gray-400">0{step.number}</div>
              </div>
              
              <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 group-hover:bg-clip-text">
                {step.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
            <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            Tips for Best Results
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 p-4 bg-slate-800/30 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400 flex-shrink-0">
                ✓
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-white">Check File Order</h4>
                <p className="text-sm text-gray-400">Use the up/down arrows to arrange files in your desired order before merging.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-slate-800/30 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                📄
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-white">Page Ranges</h4>
                <p className="text-sm text-gray-400">Use "1-5,8,10-12" format to select specific pages from each PDF.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-slate-800/30 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 flex-shrink-0">
                🔒
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-white">Privacy First</h4>
                <p className="text-sm text-gray-400">All processing happens in your browser. Files never leave your device.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-slate-800/30 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400 flex-shrink-0">
                ⚡
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-white">Large Files Supported</h4>
                <p className="text-sm text-gray-400">Merge large PDFs up to hundreds of MB without any limitations.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}