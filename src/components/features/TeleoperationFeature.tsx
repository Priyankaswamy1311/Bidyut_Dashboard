import React, { useState } from 'react';
import type { RobotData } from '../dashboard/MonitoringDashboard';

interface TeleoperationFeatureProps {
  robotData: RobotData;
  userRole: 'admin' | 'operator';
}

export default function TeleoperationFeature({ robotData, userRole }: TeleoperationFeatureProps) {
  const isG1 = robotData.name.includes('G1');
  const [activeTab, setActiveTab] = useState('Thermal');

  const g1Actions = ['Walk', 'Run', 'Stand', 'Sit', 'Turn', 'Stop', 'Dance', 'Wave', 'Bow', 'Stretch', 'Squat'];
  const go2Actions = ['Forward', 'Backward', 'Left', 'Right', 'Sit', 'Stand', 'Run', 'Patrol'];
  const actions = isG1 ? g1Actions : go2Actions;

  const batteryLevel = isG1 ? '78%' : '91%';
  const robotId = isG1 ? 'G1-Humanoid-01' : 'GO2-Dog-01';
  const modeName = isG1 ? 'G1 Mode' : 'GO2 Mode';

  const tabs = ['Front', 'Rear', 'Depth', 'Thermal', 'LiDAR'];

  return (
    <div className="w-full h-full bg-white flex flex-col p-5 overflow-hidden text-gray-900">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-[22px] font-semibold text-black mb-1.5">
          Teleoperation — {robotId}
        </h1>
        <div className="text-[13px] text-gray-500">
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-4 flex-1 min-h-0 mb-4">
        {/* Left Side (Camera) */}
        <div className="flex flex-col h-full">
          <div className="bg-[#0d1b2a] rounded-xl overflow-hidden relative border border-[#2a3a4a] flex-1 flex flex-col">
            <div className="flex justify-between items-center p-3 px-4 absolute top-0 left-0 right-0 z-10">
              <div className="bg-black/60 px-2.5 py-1 rounded-md text-xs font-semibold text-white flex items-center">
                <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-1.5 animate-pulse"></span>
                REC
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span>24ms</span>
                <span>RTT</span>
                <span className="bg-red-500 text-white px-2.5 py-0.5 rounded text-[11px] font-bold">LIVE</span>
              </div>
            </div>
            
            <div className="flex-1 flex items-center justify-center relative min-h-[200px]">
              <div className="relative w-[280px] h-[280px]">
                <div className="absolute w-[260px] h-[260px] border-2 border-dashed border-white/30 rounded-full top-[10px] left-[10px]"></div>
                <div className="absolute w-[140px] h-[140px] border border-white/50 top-[70px] left-[70px]"></div>
                <div className="absolute w-3 h-3 bg-white rounded-full top-[134px] left-[134px] shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
                <div className="absolute w-[260px] h-[1px] bg-white/30 top-[140px] left-[10px]"></div>
                <div className="absolute w-[1px] h-[260px] bg-white/30 top-[10px] left-[140px]"></div>
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-4 text-center text-sm text-white font-medium tracking-wide">
              {activeTab.toUpperCase()} CAMERA <span className="mx-2 text-gray-500">•</span> WebRTC <span className="mx-2 text-gray-500">•</span> 1080p <span className="mx-2 text-gray-500">•</span> 28fps
            </div>
          </div>

          {/* Camera Tabs */}
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-md border text-[13px] transition-colors whitespace-nowrap
                  ${activeTab === tab 
                    ? 'bg-gray-900 text-white border-gray-900' 
                    : 'bg-white text-gray-900 border-gray-200 hover:bg-slate-50'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex flex-col gap-4 h-full overflow-y-auto pr-2 pb-2">
          {/* Motion Controls */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 text-gray-900 shadow-sm shrink-0">
            <div className="flex items-center gap-2.5 mb-4 text-sm font-medium">
              <span>🎮</span>
              <span>Motion Controls</span>
              <span className="bg-gray-900 text-white px-2.5 py-0.5 rounded text-xs ml-auto">{modeName}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="text-center">
                <div className="text-xs text-gray-600 mb-3">D-PAD - Zenoh</div>
                <div className="grid grid-cols-[60px_60px_60px] grid-rows-[50px_50px_50px] gap-1 justify-center">
                  <button className="col-start-2 row-start-1 bg-white border border-gray-200 rounded-lg text-lg hover:bg-slate-50 transition-colors flex items-center justify-center">↑</button>
                  <button className="col-start-1 row-start-2 bg-white border border-gray-200 rounded-lg text-lg hover:bg-slate-50 transition-colors flex items-center justify-center">←</button>
                  <button className="col-start-2 row-start-2 bg-gray-200 border border-gray-300 rounded-lg text-xl hover:bg-gray-300 transition-colors flex items-center justify-center">□</button>
                  <button className="col-start-3 row-start-2 bg-white border border-gray-200 rounded-lg text-lg hover:bg-slate-50 transition-colors flex items-center justify-center">→</button>
                  <button className="col-start-2 row-start-3 bg-white border border-gray-200 rounded-lg text-lg hover:bg-slate-50 transition-colors flex items-center justify-center">↓</button>
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-gray-600 mb-3">Quick Actions</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {actions.map(action => (
                    <button key={action} className="px-1 py-2 rounded-md border border-gray-200 bg-white text-xs hover:bg-slate-50 transition-colors">
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Virtual Joysticks */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-4 border border-gray-200 text-gray-900 shadow-sm shrink-0 flex flex-col min-h-[160px]">
            <div className="flex items-center gap-2 text-[13px] font-medium mb-3">
              <span>🕹️</span>
              <span>Virtual Joysticks</span>
            </div>
            <div className="flex justify-around items-center flex-1">
              <div className="flex flex-col items-center gap-2">
                <div className="w-[100px] h-[100px] rounded-full bg-slate-300 border-2 border-slate-400 relative flex items-center justify-center shadow-[inset_0_2px_10px_rgba(0,0,0,0.1)]">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-50 to-slate-200 border border-slate-300 shadow-md absolute cursor-pointer hover:scale-105 transition-transform"></div>
                </div>
                <div className="text-[11px] text-gray-600 font-semibold uppercase">L-Stick (Move)</div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-[100px] h-[100px] rounded-full bg-slate-300 border-2 border-slate-400 relative flex items-center justify-center shadow-[inset_0_2px_10px_rgba(0,0,0,0.1)]">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-50 to-slate-200 border border-slate-300 shadow-md absolute cursor-pointer hover:scale-105 transition-transform"></div>
                </div>
                <div className="text-[11px] text-gray-600 font-semibold uppercase">R-Stick (Look)</div>
              </div>
            </div>
          </div>

          {/* Command Log - Only visible to admins */}
          {userRole !== 'operator' && (
            <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-4 border border-gray-200 text-gray-900 shadow-sm shrink-0 flex flex-col">
              <div className="flex items-center gap-2 text-[13px] font-medium mb-3">
                <span>✓</span>
                <span>Command Acknowledgement Log</span>
              </div>
              <div className="flex items-center gap-2.5 py-2 border-t border-black/5">
                <span className="bg-gray-900 text-white px-2 py-0.5 rounded text-[11px] font-semibold">Exec</span>
                <span className="text-[13px]">Session started</span>
                <span className="text-xs text-gray-600">{robotId}</span>
                <span className="ml-auto text-xs text-gray-600 font-mono">12:59:21</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Safety Interlocks */}
      <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 text-gray-900 shadow-sm shrink-0">
        <div className="flex items-center gap-2.5 text-sm font-medium mb-4">
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
            <div className="text-xs text-gray-500 mb-2">Battery Level</div>
            <div className="text-[22px] font-semibold mb-2">{batteryLevel}</div>
            <span className="bg-gray-900 text-white px-2.5 py-0.5 rounded text-[11px] font-semibold inline-block">PASS</span>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
            <div className="text-xs text-gray-500 mb-2">Network Quality</div>
            <div className="text-[22px] font-semibold mb-2">Good</div>
            <span className="bg-gray-900 text-white px-2.5 py-0.5 rounded text-[11px] font-semibold inline-block">PASS</span>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
            <div className="text-xs text-gray-500 mb-2">Motor Health</div>
            <div className="text-[22px] font-semibold mb-2">Normal</div>
            <span className="bg-gray-900 text-white px-2.5 py-0.5 rounded text-[11px] font-semibold inline-block">PASS</span>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
            <div className="text-xs text-gray-500 mb-2">Localization</div>
            <div className="text-[22px] font-semibold mb-2">Active</div>
            <span className="bg-gray-900 text-white px-2.5 py-0.5 rounded text-[11px] font-semibold inline-block">PASS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
