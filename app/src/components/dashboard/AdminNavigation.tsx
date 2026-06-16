import React, { useState } from 'react';
import { ArrowLeft, Search, Mic, AlertTriangle, Settings2, Play, RotateCcw, Activity, Zap, Maximize2, Crosshair, ChevronRight, ChevronLeft, ChevronUp, ChevronDown } from 'lucide-react';

export default function AdminNavigation() {
  const [velocityLimit, setVelocityLimit] = useState(75);
  const [armTorque, setArmTorque] = useState(40);
  const [gripPressure, setGripPressure] = useState(90);

  const [stabilization, setStabilization] = useState(true);
  const [obstacleAvoidance, setObstacleAvoidance] = useState(true);
  const [debugOverlay, setDebugOverlay] = useState(false);

  return (
    <div className="w-full h-full flex flex-col p-4 md:p-6 overflow-y-auto animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 shrink-0 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold text-gray-900">Test Area</span>
              <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide border border-gray-200">
                DIAGNOSTIC MODE
              </span>
            </div>
            <div className="text-xs text-gray-500 flex items-center gap-2 font-medium">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></span>
              Sector 4 // Unit: Rover X-1
            </div>
          </div>
        </div>

        <div className="flex-1 flex justify-center max-w-md mx-8">
          <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 w-full focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-300 transition-all">
            <Search className="w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              className="border-none outline-none text-[13px] text-gray-700 w-full bg-transparent placeholder-gray-400 font-medium" 
              placeholder="Search unit ID or command..." 
            />
            <Mic className="w-4 h-4 text-gray-400 cursor-pointer hover:text-blue-500 transition-colors" />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right hidden lg:block">
            <div className="text-[9px] text-gray-400 uppercase tracking-widest font-bold mb-0.5">System Time</div>
            <div className="text-sm text-gray-900 font-bold font-mono">14:45:02</div>
          </div>
          <div className="text-xs text-gray-500 font-bold hidden lg:block">#TST-9942</div>
          <button className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-full text-[13px] font-bold tracking-wide transition-all shadow-sm active:scale-95">
            <AlertTriangle className="w-4 h-4" />
            EMERGENCY STOP
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        
        {/* Left Panel */}
        <div className="w-full lg:w-[280px] flex flex-col gap-6 shrink-0">
          {/* Controls Card */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex-shrink-0">
            <div className="flex items-center justify-between mb-5">
              <div className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Settings2 className="w-5 h-5 text-gray-500" />
                Controls
              </div>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-[11px] font-bold">
                Manual
              </span>
            </div>

            <div className="flex gap-3 mb-6">
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-[13px] text-gray-700 font-semibold transition-all shadow-sm">
                <Play className="w-4 h-4" /> Start
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-[13px] text-gray-700 font-semibold transition-all shadow-sm">
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
            </div>

            {/* Sliders */}
            <div className="space-y-5 mb-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-xs text-gray-600 font-semibold">Velocity Limit</span>
                  <span className="text-xs text-gray-900 font-bold">{velocityLimit}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full relative">
                  <div className="h-full bg-gray-800 rounded-full relative" style={{ width: `${velocityLimit}%` }}>
                    <div className="absolute right-[-8px] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-gray-400 rounded-full shadow-sm cursor-pointer hover:border-gray-800 transition-colors"></div>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-xs text-gray-600 font-semibold">Arm Torque</span>
                  <span className="text-xs text-gray-900 font-bold">{armTorque}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full relative">
                  <div className="h-full bg-gray-600 rounded-full relative" style={{ width: `${armTorque}%` }}>
                    <div className="absolute right-[-8px] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-gray-400 rounded-full shadow-sm cursor-pointer hover:border-gray-600 transition-colors"></div>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-xs text-gray-600 font-semibold">Grip Pressure</span>
                  <span className="text-xs text-gray-900 font-bold">{gripPressure}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full relative">
                  <div className="h-full bg-gray-400 rounded-full relative" style={{ width: `${gripPressure}%` }}>
                    <div className="absolute right-[-8px] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-gray-400 rounded-full shadow-sm cursor-pointer hover:border-gray-500 transition-colors"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Toggles */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600 font-semibold">Stabilization</span>
                <button 
                  onClick={() => setStabilization(!stabilization)}
                  className={`w-9 h-5 rounded-full relative transition-colors ${stabilization ? 'bg-gray-900' : 'bg-gray-200'}`}
                >
                  <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow-sm ${stabilization ? 'translate-x-4' : ''}`}></div>
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600 font-semibold">Obstacle Avoidance</span>
                <button 
                  onClick={() => setObstacleAvoidance(!obstacleAvoidance)}
                  className={`w-9 h-5 rounded-full relative transition-colors ${obstacleAvoidance ? 'bg-gray-900' : 'bg-gray-200'}`}
                >
                  <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow-sm ${obstacleAvoidance ? 'translate-x-4' : ''}`}></div>
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600 font-semibold">Debug Overlay</span>
                <button 
                  onClick={() => setDebugOverlay(!debugOverlay)}
                  className={`w-9 h-5 rounded-full relative transition-colors ${debugOverlay ? 'bg-gray-900' : 'bg-gray-200'}`}
                >
                  <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow-sm ${debugOverlay ? 'translate-x-4' : ''}`}></div>
                </button>
              </div>
            </div>
          </div>

          {/* System Logs */}
          <div className="bg-gradient-to-br from-[#E5E7EB] to-[#9CA3AF] rounded-2xl p-5 shadow-sm flex-1 min-h-[200px] overflow-hidden flex flex-col border border-gray-300">
            <div className="flex items-center gap-2 mb-4 shrink-0">
              <span className="text-gray-600 text-sm font-mono">❯</span>
              <span className="text-[13px] font-bold text-gray-900 tracking-wide">System Logs</span>
            </div>
            <div className="flex-1 overflow-y-auto font-mono text-[11px] space-y-2">
              <div className="flex gap-3 text-gray-800">
                <span className="text-gray-600 w-12 shrink-0">10:42:12</span>
                <span className="text-gray-500">❯</span>
                <span className="text-gray-700">Hydraulics pressure: 2400 PSI</span>
              </div>
              <div className="flex gap-3 text-gray-800">
                <span className="text-gray-600 w-12 shrink-0">02:24:53</span>
                <span className="text-gray-500">❯</span>
                <span className="text-gray-700">Holding position steady</span>
              </div>
              <div className="flex gap-3 text-gray-800">
                <span className="text-gray-600 w-12 shrink-0">02:24:54</span>
                <span className="text-gray-500">❯</span>
                <span className="text-gray-700">Holding position steady</span>
              </div>
              <div className="flex gap-3 text-gray-900">
                <span className="text-gray-600 w-12 shrink-0">02:24:56</span>
                <span className="text-gray-500">❯</span>
                <span className="text-gray-900 font-bold">Holding position steady</span>
              </div>
              <div className="flex gap-3 text-gray-800">
                <span className="text-gray-600 w-12 shrink-0">02:24:58</span>
                <span className="text-gray-500">❯</span>
                <span className="text-gray-700">Holding position steady</span>
              </div>
              <div className="text-gray-600 animate-pulse w-max">_</div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          {/* Video Section */}
          <div className="relative rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 shadow-xl" style={{ height: '520px' }}>
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=600&fit=crop" 
              alt="Lab interior" 
              className="w-full h-full object-cover opacity-80"
            />

            <div className="absolute top-5 left-5 flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></span>
              <span className="text-white text-[11px] font-bold tracking-widest uppercase">Live Feed</span>
            </div>

            <button className="absolute top-5 right-5 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/70 transition-colors border border-white/10">
              <Maximize2 className="w-4 h-4" />
            </button>

            {/* PTZ Overlay */}
            <div className="absolute bottom-6 right-6 w-[140px] h-[140px]">
              <div className="w-full h-full rounded-full bg-black/30 backdrop-blur-sm border border-white/20 relative shadow-2xl">
                <button className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center cursor-crosshair">
                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Axis info */}
            <div className="absolute bottom-6 left-6 bg-black/60 backdrop-blur-md rounded-xl p-4 border border-white/10 min-w-[140px]">
              <div className="flex justify-between items-center gap-6 mb-2">
                <span className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">X-Axis</span>
                <span className="text-[13px] text-white font-mono font-bold">12.4°</span>
              </div>
              <div className="flex justify-between items-center gap-6 mb-2">
                <span className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">Y-Axis</span>
                <span className="text-[13px] text-white font-mono font-bold">-04.2°</span>
              </div>
              <div className="flex justify-between items-center gap-6">
                <span className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">Z-Axis</span>
                <span className="text-[13px] text-white font-mono font-bold">88.1°</span>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="flex flex-col md:flex-row gap-6 shrink-0">
            {/* Motor Load */}
            <div className="flex-[2] bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-gray-500" />
                  Motor Load
                </div>
                <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide border border-gray-200">
                  NORMAL
                </span>
              </div>
              
              <div className="flex items-end gap-1.5 h-24">
                {[45, 30, 60, 25, 50, 35, 70, 20, 55, 40, 65, 28, 75, 32, 48].map((val, i) => (
                  <div key={i} className="flex-1 h-full rounded-t-md relative overflow-hidden bg-gray-100 group cursor-pointer">
                    <div 
                      className={`absolute bottom-0 w-full rounded-t-md transition-all duration-300 group-hover:bg-gray-600 ${i % 2 === 0 ? 'bg-gray-800' : 'bg-gray-300'}`}
                      style={{ height: `${val}%` }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Power Consumption */}
            <div className="flex-1 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-5 h-5 text-gray-500" />
                  <span className="text-sm font-bold text-gray-900">Power</span>
                </div>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-bold text-gray-900">420</span>
                  <span className="text-sm text-gray-500 font-semibold">W</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-xs text-gray-600 font-semibold">Battery A</span>
                    <span className="text-xs text-gray-900 font-bold">84%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gray-800 rounded-full" style={{ width: '84%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-xs text-gray-600 font-semibold">Battery B</span>
                    <span className="text-xs text-gray-900 font-bold">92%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gray-800 rounded-full" style={{ width: '92%' }}></div>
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
