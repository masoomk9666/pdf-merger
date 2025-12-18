export default function Footer() {
  return (
    <footer className="glass-card rounded-t-2xl mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">Engineer Saad Tools</span>
            </div>
            <p className="text-gray-400">
              Free online tools for all your needs. Fast, secure, and 100% free.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Features</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">How to Use</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Tools</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">PDF Merger</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">PDF Splitter</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">PDF Compressor</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">PDF Converter</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-700 pt-8 text-center">
          <p className="text-gray-500">
            © {new Date().getFullYear()} TCU Tools. All rights reserved. 
            This tool processes files locally in your browser for maximum privacy.
          </p>
        </div>
      </div>
    </footer>
  );
}