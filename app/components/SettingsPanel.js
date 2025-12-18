'use client';

import { useState } from 'react';

export default function SettingsPanel({ onMerge, isMerging, progress, filesCount }) {
  const [settings, setSettings] = useState({
    outputName: 'merged-document.pdf',
    pageOrder: 'sequential',
    compressionLevel: 50,
    pageRange: '',
  });

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const pageOrders = [
    { value: 'sequential', label: 'Sequential (File by File)', description: 'Add all pages from each file in order' },
    { value: 'interleaved', label: 'Interleaved (Page by Page)', description: 'Take one page from each file in rotation' },
  ];

  return (
    <div className="glass-card rounded-2xl p-6 mb-10">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Merge Settings
        </h2>
        <div className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-lg">
          Advanced Options
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Output Filename */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">
            <div className="flex items-center gap-2 mb-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Output Filename
            </div>
          </label>
          <div className="relative">
            <input
              type="text"
              value={settings.outputName}
              onChange={(e) => handleSettingChange('outputName', e.target.value)}
              className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
              placeholder="merged-document.pdf"
            />
            <div className="absolute inset-y-0 right-3 flex items-center text-gray-400">
              .pdf
            </div>
          </div>
        </div>

        {/* Page Order */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">
            <div className="flex items-center gap-2 mb-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Page Order
            </div>
          </label>
          <select
            value={settings.pageOrder}
            onChange={(e) => handleSettingChange('pageOrder', e.target.value)}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
          >
            {pageOrders.map((order) => (
              <option key={order.value} value={order.value} className="bg-slate-800">
                {order.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-400">
            {pageOrders.find(o => o.value === settings.pageOrder)?.description}
          </p>
        </div>

        {/* Compression Level */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Compression Level
              </div>
              <span className="text-blue-300 font-semibold">{settings.compressionLevel}%</span>
            </div>
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.compressionLevel}
            onChange={(e) => handleSettingChange('compressionLevel', parseInt(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>No Compression</span>
            <span>Maximum</span>
          </div>
        </div>

        {/* Page Range */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">
            <div className="flex items-center gap-2 mb-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
              Page Range (Optional)
            </div>
          </label>
          <input
            type="text"
            value={settings.pageRange}
            onChange={(e) => handleSettingChange('pageRange', e.target.value)}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
            placeholder="e.g., 1-5,8,10-12"
          />
          <p className="text-xs text-gray-400">
            Leave empty to include all pages
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      {isMerging && (
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-300 mb-2">
            <span>Merging PDFs...</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Merge Button */}
      <button
        onClick={() => onMerge(settings)}
        disabled={isMerging || filesCount < 2}
        className="w-full py-4 bg-gradient-to-r text-white from-blue-600 via-blue-500 to-cyan-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
      >
        {isMerging ? (
          <div className="flex items-center justify-center gap-3">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Merging PDFs...
          </div>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <span className="relative flex items-center justify-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
              {filesCount < 2 
                ? 'Add More PDFs to Merge' 
                : `Merge ${filesCount} PDF${filesCount !== 1 ? 's' : ''}`
              }
            </span>
          </>
        )}
      </button>
    </div>
  );
}