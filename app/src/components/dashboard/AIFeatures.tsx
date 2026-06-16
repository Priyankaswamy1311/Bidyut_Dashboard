import React, { useState } from 'react';
import { Plus, ArrowUp, Image as ImageIcon, Edit3, Search, Activity } from 'lucide-react';

export default function AIFeatures() {
  const [query, setQuery] = useState('');

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-white font-sans animate-fade-in-up">
      <div className="w-full max-w-[800px] flex flex-col items-center justify-center mt-[-10vh]">
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-8 tracking-tight">
          What can Bidyut help with?
        </h1>
        
        <div className="w-full relative group shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-[32px] bg-[#f4f4f4] transition-all focus-within:bg-white focus-within:shadow-[0_2px_16px_rgba(0,0,0,0.1)] border border-transparent focus-within:border-gray-200">
          <div className="flex items-center px-4 py-3 min-h-[60px]">
            <button className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
              <Plus className="w-5 h-5" />
            </button>
            <input 
              type="text" 
              className="flex-1 bg-transparent border-none outline-none px-4 text-base text-gray-900 placeholder:text-gray-500"
              placeholder="Ask anything..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button 
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                query.trim() ? 'bg-black text-white hover:opacity-80' : 'bg-[#e5e5e5] text-gray-400'
              }`}
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <ImageIcon className="w-4 h-4 text-blue-500" />
            Create an image
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <Edit3 className="w-4 h-4 text-orange-500" />
            Write or edit
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <Search className="w-4 h-4 text-green-500" />
            Look something up
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <Activity className="w-4 h-4 text-purple-500" />
            Analyze telemetry
          </button>
        </div>
      </div>
    </div>
  );
}
