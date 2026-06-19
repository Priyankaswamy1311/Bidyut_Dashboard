import React, { useState, useEffect } from 'react';

export default function AdminFeature() {
  const [systemTime, setSystemTime] = useState('');

  useEffect(() => {
    const updateTime = () => setSystemTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-white flex flex-col p-6 overflow-hidden text-gray-900">
      <div className="w-full h-full flex flex-col max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2.5">
                <span className="text-base font-bold">Test Area</span>
                <span className="bg-gray-100 text-gray-900 px-2.5 py-1 rounded-full text-[10px] font-bold border border-gray-300 tracking-wider">
                  DIAGNOSTIC MODE
                </span>
              </div>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="flex items-center gap-2.5 bg-gray-50 border border-gray-300 rounded-full px-4 py-2 w-[320px]">
              <span className="text-gray-600 text-sm">⚡</span>
              <input 
                type="text" 
                className="border-none outline-none text-[13px] text-gray-900 w-full bg-transparent placeholder-gray-400" 
                placeholder="Search unit ID or command..." 
              />
              <span className="text-gray-600 text-sm cursor-pointer">🎤</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[9px] text-gray-500 uppercase tracking-wider">System Time</div>
              <div className="text-sm text-gray-900 font-semibold">{systemTime}</div>
            </div>
            <button className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2.5 rounded-full text-[13px] font-bold cursor-pointer hover:bg-black transition-colors tracking-wide">
              <span className="text-sm">⚠</span>
              EMERGENCY STOP
            </button>
          </div>
        </div>

        {/* Main Layout */}
        <div className="flex gap-6 flex-1 min-h-0">
          {/* Left Panel */}
          <div className="w-[320px] flex flex-col gap-5 h-full shrink-0">
            {/* Controls */}
            <div className="bg-gradient-to-br from-gray-200 to-gray-400 border border-gray-300 rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm font-bold flex items-center gap-2">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v6m0 6v6" />
                    <path d="m21 12-6-6m-6 6 6 6" />
                  </svg>
                  Controls
                </div>
                <span className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full text-[11px] font-semibold">Manual</span>
              </div>

              <div className="flex gap-2.5 mb-5">
                <button className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl border border-gray-300 bg-white text-[13px] text-gray-700 font-medium hover:bg-gray-50 transition-colors shadow-sm">
                  <span className="text-sm">▶</span> Start
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl border border-gray-300 bg-white text-[13px] text-gray-700 font-medium hover:bg-gray-50 transition-colors shadow-sm">
                  <span className="text-sm">↺</span> Reset
                </button>
              </div>

              {/* Sliders */}
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-xs text-gray-700 font-medium">Velocity Limit</span>
                  <span className="text-xs text-gray-900 font-bold">75%</span>
                </div>
                <div className="w-full h-2 bg-gray-300 rounded-full relative">
                  <div className="h-full bg-gray-900 rounded-full relative w-[75%]">
                    <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-gray-400 rounded-full shadow-sm"></div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-xs text-gray-700 font-medium">Arm Torque</span>
                  <span className="text-xs text-gray-900 font-bold">40%</span>
                </div>
                <div className="w-full h-2 bg-gray-300 rounded-full relative">
                  <div className="h-full bg-gray-900 rounded-full relative w-[40%]">
                    <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-gray-400 rounded-full shadow-sm"></div>
                  </div>
                </div>
              </div>

              <div className="mb-4.5">
                <div className="flex justify-between mb-2">
                  <span className="text-xs text-gray-700 font-medium">Grip Pressure</span>
                  <span className="text-xs text-gray-900 font-bold">90%</span>
                </div>
                <div className="w-full h-2 bg-gray-300 rounded-full relative">
                  <div className="h-full bg-gray-900 rounded-full relative w-[90%]">
                    <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-gray-400 rounded-full shadow-sm"></div>
                  </div>
                </div>
              </div>

              {/* Toggles */}
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-xs text-gray-600 font-medium">Stabilization</span>
                <div className="w-9 h-5 bg-gray-900 rounded-full relative cursor-pointer">
                  <div className="absolute w-4 h-4 bg-white rounded-full top-[2px] left-[2px] translate-x-4 transition-transform shadow-sm"></div>
                </div>
              </div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-xs text-gray-600 font-medium">Obstacle Avoidance</span>
                <div className="w-9 h-5 bg-gray-900 rounded-full relative cursor-pointer">
                  <div className="absolute w-4 h-4 bg-white rounded-full top-[2px] left-[2px] translate-x-4 transition-transform shadow-sm"></div>
                </div>
              </div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600 font-medium">Debug Overlay</span>
                <div className="w-9 h-5 bg-gray-300 rounded-full relative cursor-pointer">
                  <div className="absolute w-4 h-4 bg-white rounded-full top-[2px] left-[2px] transition-transform shadow-sm"></div>
                </div>
              </div>
            </div>

            {/* System Logs */}
            <div className="bg-gradient-to-br from-gray-200 to-gray-400 border border-gray-300 rounded-2xl p-4 flex-1 min-h-[200px] shadow-sm flex flex-col">
              <div className="flex items-center gap-2 mb-3 shrink-0">
                <span className="text-sm">❯</span>
                <span className="text-[13px] font-bold">System Logs</span>
              </div>
              <div className="flex-1 overflow-y-auto">
                <div className="flex gap-2.5 mb-2.5 text-[11px] font-mono">
                  <span className="text-gray-600 w-12 shrink-0">10:42:12</span>
                  <span className="text-gray-600 shrink-0">❯</span>
                  <span className="text-gray-700">Hydraulics pressure: 2400 PSI</span>
                </div>
                <div className="flex gap-2.5 mb-2.5 text-[11px] font-mono">
                  <span className="text-gray-600 w-12 shrink-0">02:24:53</span>
                  <span className="text-gray-600 shrink-0">❯</span>
                  <span className="text-gray-700">Holding position steady</span>
                </div>
                <div className="flex gap-2.5 mb-2.5 text-[11px] font-mono">
                  <span className="text-gray-600 w-12 shrink-0">02:24:54</span>
                  <span className="text-gray-600 shrink-0">❯</span>
                  <span className="text-gray-700">Holding position steady</span>
                </div>
                <div className="flex gap-2.5 mb-2.5 text-[11px] font-mono">
                  <span className="text-gray-600 w-12 shrink-0">02:24:56</span>
                  <span className="text-gray-600 shrink-0">❯</span>
                  <span className="text-gray-900 font-bold">Holding position steady</span>
                </div>
                <div className="flex gap-2.5 mb-2.5 text-[11px] font-mono">
                  <span className="text-gray-600 w-12 shrink-0">02:24:58</span>
                  <span className="text-gray-600 shrink-0">❯</span>
                  <span className="text-gray-700">Holding position steady</span>
                </div>
                <span className="text-gray-900 font-mono text-[11px] animate-pulse">_</span>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="flex-1 flex flex-col gap-5 min-w-0 h-full">
            {/* Video */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-900 flex-1 min-h-0 shadow-sm border border-gray-300">
              <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=420&fit=crop" alt="Lab interior" className="w-full h-full object-cover" />

              <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
                <span className="text-white text-[11px] font-bold tracking-wider">LIVE FEED</span>
              </div>

              <button className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center text-sm backdrop-blur-sm border border-white/10 hover:bg-black/70 transition-colors">
                ⛶
              </button>

              <div className="absolute bottom-4 right-4 w-[120px] h-[120px]">
                <div className="w-full h-full rounded-full bg-black/40 backdrop-blur-sm relative border border-white/20 shadow-lg">
                  <button className="absolute w-7 h-7 rounded-full bg-white/15 text-white flex items-center justify-center text-xs hover:bg-white/25 transition-colors top-2 left-1/2 -translate-x-1/2 border border-white/10">↑</button>
                  <button className="absolute w-7 h-7 rounded-full bg-white/15 text-white flex items-center justify-center text-xs hover:bg-white/25 transition-colors bottom-2 left-1/2 -translate-x-1/2 border border-white/10">↓</button>
                  <button className="absolute w-7 h-7 rounded-full bg-white/15 text-white flex items-center justify-center text-xs hover:bg-white/25 transition-colors left-2 top-1/2 -translate-y-1/2 border border-white/10">←</button>
                  <button className="absolute w-7 h-7 rounded-full bg-white/15 text-white flex items-center justify-center text-xs hover:bg-white/25 transition-colors right-2 top-1/2 -translate-y-1/2 border border-white/10">→</button>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_4px_white]"></div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-16 left-4 bg-black/60 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10 shadow-lg">
                <div className="flex justify-between gap-6 mb-1.5 text-[11px]">
                  <span className="text-gray-400">X-Axis</span>
                  <span className="text-white font-semibold font-mono">12.4°</span>
                </div>
                <div className="flex justify-between gap-6 mb-1.5 text-[11px]">
                  <span className="text-gray-400">Y-Axis</span>
                  <span className="text-white font-semibold font-mono">-04.2°</span>
                </div>
                <div className="flex justify-between gap-6 text-[11px]">
                  <span className="text-gray-400">Z-Axis</span>
                  <span className="text-white font-semibold font-mono">88.1°</span>
                </div>
              </div>
            </div>

            {/* Bottom Stats */}
            <div className="flex gap-4 shrink-0">
              <div className="flex-[2] bg-gradient-to-br from-gray-200 to-gray-400 border border-gray-300 rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-[13px] font-bold text-gray-900 flex items-center gap-2">
                    <span className="text-sm">〰</span> Motor Load
                  </div>
                  <span className="bg-gray-100 text-gray-900 px-2.5 py-1 rounded-full text-[10px] font-bold border border-gray-300">Normal</span>
                </div>
                <div className="flex items-end gap-2 h-20">
                  <div className="flex-1 rounded-t bg-gray-900 h-[45%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-400 h-[30%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-900 h-[60%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-400 h-[25%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-900 h-[50%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-400 h-[35%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-900 h-[70%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-400 h-[20%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-900 h-[55%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-400 h-[40%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-900 h-[65%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-400 h-[28%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-900 h-[75%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-400 h-[32%] transition-all"></div>
                  <div className="flex-1 rounded-t bg-gray-900 h-[48%] transition-all"></div>
                </div>
              </div>

              <div className="flex-1 bg-gradient-to-br from-gray-200 to-gray-400 border border-gray-300 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[13px] font-bold text-gray-900 mb-2">
                    <span className="text-sm text-yellow-600">⚡</span> Power Consumption
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    420 <span className="text-sm text-gray-600 font-medium">W</span>
                  </div>
                </div>
                
                <div className="mt-2">
                  <div className="mb-2">
                    <div className="flex justify-between mb-1.5">
                      <span className="text-xs text-gray-600 font-medium">Battery A</span>
                      <span className="text-xs text-gray-900 font-bold">84%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-300 rounded-full overflow-hidden">
                      <div className="h-full bg-gray-900 w-[84%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-xs text-gray-600 font-medium">Battery B</span>
                      <span className="text-xs text-gray-900 font-bold">92%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-300 rounded-full overflow-hidden">
                      <div className="h-full bg-gray-900 w-[92%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
