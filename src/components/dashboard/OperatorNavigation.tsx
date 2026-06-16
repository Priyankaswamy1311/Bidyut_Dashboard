import React, { useState } from 'react';
import { Camera, Settings, Mic, Video, Maximize2, MoreVertical, X, Crosshair, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Focus, Grid, Circle } from 'lucide-react';

export default function OperatorNavigation() {
  const [zoomLevel, setZoomLevel] = useState(40); // Represents 2.4x roughly
  const [focusLevel, setFocusLevel] = useState(70); // Auto focus position
  const [activeMode, setActiveMode] = useState<'rgb' | 'thermal' | 'night'>('rgb');

  return (
    <div className="w-full h-full flex flex-col p-4 md:p-6 overflow-hidden animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 shrink-0 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold text-gray-900">Vision Command</span>
            <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide border border-gray-200 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse"></span>
              LIVE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-gray-100 p-1 rounded-full">
            <button className="px-4 py-1.5 rounded-full text-xs font-bold bg-white shadow-sm text-gray-900">Focus</button>
            <button className="px-4 py-1.5 rounded-full text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors">Grid</button>
          </div>
          <button className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-5 py-2 rounded-full text-[12px] font-bold tracking-wide transition-all shadow-sm">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            REC 00:12
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        
        {/* Video Section */}
        <div className="flex-1 flex flex-col min-w-0 relative rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 shadow-xl h-full">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop" 
            alt="Office interior" 
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />

          {/* Camera Info Overlay */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-3 rounded-xl shadow-lg border border-white/20">
            <div className="text-sm font-bold text-gray-900 mb-0.5">CAM-02</div>
            <div className="text-xs text-gray-600 mb-2 font-medium">Exterior Patrol</div>
            <div className="flex gap-3 text-[11px] text-gray-500 font-bold">
              <span className="flex items-center gap-1">☁ 45%</span>
              <span className="flex items-center gap-1">☀ 72%</span>
            </div>
          </div>

          {/* Video Controls Overlay */}
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md text-gray-600 hover:text-gray-900 flex items-center justify-center transition-colors shadow-sm">
              <X className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md text-gray-600 hover:text-gray-900 flex items-center justify-center transition-colors shadow-sm">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>

          {/* Crosshair */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 pointer-events-none">
            <div className="absolute inset-0 rounded-full border-2 border-white/40"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-[2px] bg-white/60"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-[2px] bg-white/60"></div>
          </div>

          {/* Bottom Video Bar */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-2">
              <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-gray-700 shadow-sm tracking-wide">ISO 800</span>
              <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-gray-700 shadow-sm tracking-wide">f/2.8</span>
              <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-gray-700 shadow-sm tracking-wide">1/120</span>
              <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-gray-700 shadow-sm tracking-wide">4K 60FPS</span>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => setActiveMode('rgb')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors shadow-sm ${activeMode === 'rgb' ? 'bg-gray-900 text-white' : 'bg-white/90 text-gray-700'}`}
              >
                <Circle className="w-3 h-3" /> RGB
              </button>
              <button 
                onClick={() => setActiveMode('thermal')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors shadow-sm ${activeMode === 'thermal' ? 'bg-gray-700 text-white' : 'bg-white/90 text-gray-700'}`}
              >
                <Circle className="w-3 h-3" /> THERMAL
              </button>
              <button 
                onClick={() => setActiveMode('night')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors shadow-sm ${activeMode === 'night' ? 'bg-gray-500 text-white' : 'bg-white/90 text-gray-700'}`}
              >
                <Circle className="w-3 h-3" /> NIGHT
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-[300px] flex flex-col gap-6 shrink-0 h-full overflow-y-auto pr-1 pb-4">
          
          {/* Active Feeds */}
          <div className="bg-gradient-to-br from-[#E5E7EB] to-[#9CA3AF] rounded-2xl p-5 shadow-sm border border-gray-300 flex-shrink-0">
            <h3 className="text-sm font-bold text-gray-900 mb-4">Active Feeds</h3>
            
            <div className="space-y-2">
              {[
                { name: 'Unit-Alpha (Main)', location: 'Assembly Line A', active: true, img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop' },
                { name: 'Drone Scout 4', location: 'Exterior Patrol', active: false, img: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=100&h=100&fit=crop' },
                { name: 'Arm Bravo (End Effector)', location: 'Welding Station', active: true, img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop' },
                { name: 'Facility Overview A', location: 'Ceiling Mount', active: true, img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop' },
              ].map((feed, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group">
                  <img src={feed.img} className="w-11 h-11 rounded-lg object-cover bg-gray-200 shrink-0" alt="" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-bold text-gray-900 truncate mb-0.5 group-hover:text-blue-600 transition-colors">{feed.name}</div>
                    <div className="text-[11px] text-gray-500 font-medium truncate flex items-center gap-1">
                      <span className="text-[10px]">📍</span> {feed.location}
                    </div>
                  </div>
                  <div className={`w-2 h-2 rounded-full shrink-0 ${feed.active ? 'bg-gray-800' : 'bg-gray-400'}`}></div>
                </div>
              ))}
            </div>
          </div>

          {/* PTZ Controls */}
          <div className="bg-gradient-to-br from-[#E5E7EB] to-[#9CA3AF] rounded-2xl p-5 shadow-sm border border-gray-300 flex-shrink-0">
            <h3 className="text-sm font-bold text-gray-900 mb-5">PTZ Controls</h3>
            
            <div className="w-[180px] h-[180px] mx-auto mb-6 relative">
              <div className="absolute inset-0 rounded-full border-2 border-gray-100 bg-gray-50/50"></div>
              
              <button className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 hover:bg-gray-50 flex items-center justify-center transition-colors">
                <ChevronUp className="w-5 h-5" />
              </button>
              <button className="absolute bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 hover:bg-gray-50 flex items-center justify-center transition-colors">
                <ChevronDown className="w-5 h-5" />
              </button>
              <button className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 hover:bg-gray-50 flex items-center justify-center transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 hover:bg-gray-50 flex items-center justify-center transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gray-100 border-2 border-gray-400 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-gray-800 rounded-full"></div>
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-5 mb-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-xs text-gray-600 font-semibold">Zoom Level</span>
                  <span className="text-xs text-gray-900 font-bold">2.4x</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full relative">
                  <div className="h-full bg-gray-800 rounded-full relative" style={{ width: `${zoomLevel}%` }}>
                    <div className="absolute right-[-7px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white border-2 border-gray-400 rounded-full shadow-sm cursor-pointer hover:border-gray-800 transition-colors"></div>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-xs text-gray-600 font-semibold">Focus</span>
                  <span className="text-xs text-gray-900 font-bold">Auto</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full relative">
                  <div className="h-full bg-gray-600 rounded-full relative" style={{ width: `${focusLevel}%` }}>
                    <div className="absolute right-[-7px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white border-2 border-gray-400 rounded-full shadow-sm cursor-pointer hover:border-gray-600 transition-colors"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button className="flex-1 flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-bold text-gray-600 transition-colors">
                <Camera className="w-5 h-5 text-gray-500" />
                Snap
              </button>
              <button className="flex-1 flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-bold text-gray-600 transition-colors">
                <Mic className="w-5 h-5 text-gray-500" />
                Audio
              </button>
              <button className="flex-1 flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-bold text-gray-600 transition-colors">
                <Settings className="w-5 h-5 text-gray-500" />
                Config
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
