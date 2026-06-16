import React from 'react';
import type { RobotData } from '../dashboard/MonitoringDashboard';

interface InspectionFeatureProps {
  robotData: RobotData;
}

export default function InspectionFeature({ robotData }: InspectionFeatureProps) {
  const isG1 = robotData.name.includes('G1');
  const robotId = isG1 ? 'G1-Humanoid-01' : 'GO2-Dog-01';

  const g1Motors = [
    { name: 'Right Knee', temp: '42°C', status: 'NORMAL', class: 'normal' },
    { name: 'Left Knee', temp: '68°C', status: 'ELEVATED', class: 'warn' },
    { name: 'Right Hip', temp: '82°C', status: 'CRITICAL', class: 'critical' },
    { name: 'Left Hip', temp: '45°C', status: 'NORMAL', class: 'normal' },
  ];

  const go2Motors = [
    { name: 'Front Left', temp: '42°C', status: 'NORMAL', class: 'normal' },
    { name: 'Front Right', temp: '68°C', status: 'ELEVATED', class: 'warn' },
    { name: 'Rear Left', temp: '82°C', status: 'CRITICAL', class: 'critical' },
    { name: 'Rear Right', temp: '45°C', status: 'NORMAL', class: 'normal' },
  ];

  const motors = isG1 ? g1Motors : go2Motors;

  const getStatusColor = (statusClass: string) => {
    if (statusClass === 'normal') return 'bg-gray-900';
    if (statusClass === 'warn') return 'bg-gray-900';
    if (statusClass === 'critical') return 'bg-gray-900';
    return 'bg-gray-900';
  };

  return (
    <div className="w-full h-full bg-white flex flex-col p-5 overflow-hidden text-gray-900 overflow-y-auto">
      <div className="max-w-[1400px] w-full mx-auto h-full flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900 mb-1.5">
            Inspection Module
          </h1>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0 mb-4">
          {/* Left: Visual Inspection */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 flex flex-col shadow-sm">
            <div className="flex items-center gap-2.5 mb-4 text-sm font-medium">
              <span className="text-base">👁️</span>
              <span>Visual Inspection Results</span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="text-xs text-gray-500 mb-2">Cracks Detected</div>
                <div className="text-2xl font-bold mb-1 text-gray-900">2</div>
                <div className="text-xs text-gray-600">Zone B, C</div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="text-xs text-gray-500 mb-2">Corrosion</div>
                <div className="text-2xl font-bold mb-1 text-gray-900">1</div>
                <div className="text-xs text-gray-600">Pipe section 4</div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="text-xs text-gray-500 mb-2">Leaks</div>
                <div className="text-2xl font-bold mb-1 text-gray-900">0</div>
                <div className="text-xs text-gray-600">Clear</div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="text-xs text-gray-500 mb-2">Anomalies</div>
                <div className="text-2xl font-bold mb-1 text-gray-900">3</div>
                <div className="text-xs text-gray-600">AI detected</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-5 border border-gray-200 relative flex-1 min-h-[160px] flex items-center justify-center gap-5">
              <div className="w-20 h-20 rounded-md border-2 border-gray-900 flex flex-col items-center justify-center relative bg-white">
                <div className="absolute -top-5 text-[10px] font-semibold whitespace-nowrap text-gray-900">NORMAL</div>
              </div>
              <div className="w-20 h-20 rounded-md border-2 border-gray-900 flex flex-col items-center justify-center relative bg-white">
                <div className="absolute -top-5 text-[10px] font-semibold whitespace-nowrap text-gray-900">CRACK 94.2%</div>
              </div>
              <div className="w-20 h-20 rounded-md border-2 border-gray-900 flex flex-col items-center justify-center relative bg-white">
                <div className="absolute -top-5 text-[10px] font-semibold whitespace-nowrap text-gray-900">CORROSION 78%</div>
              </div>
              <div className="absolute bottom-2 left-0 right-0 text-center text-[11px] text-gray-900 font-mono">
                AI Vision · YOLOv8 · Zenoh Results
              </div>
            </div>
          </div>

          {/* Right: Camera Feed Section */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 flex flex-col shadow-sm">
            <div className="flex items-center gap-2.5 mb-4 text-sm font-medium">
              <span className="text-base">📹</span>
              <span>Camera Feed</span>
            </div>
            <div className="flex flex-col gap-4 flex-1">
              <div className="bg-[#0d1b2a] rounded-lg border border-[#1e3a5f] overflow-hidden relative flex flex-col flex-1">
                <div className="flex justify-between items-center p-2.5 px-3.5 bg-black/40">
                  <span className="text-xs font-semibold text-white">Front Camera</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded font-bold bg-red-600/30 text-red-400">● REC</span>
                    <span className="text-[10px] px-2 py-0.5 rounded font-bold bg-red-600 text-white">LIVE</span>
                  </div>
                </div>
                <div className="flex-1 min-h-[120px] flex items-center justify-center relative">
                  <div className="text-center text-gray-600">
                    <div className="text-5xl mb-2">📷</div>
                    <div className="text-xs">Front Camera Feed</div>
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 text-[11px] text-green-400 font-mono">1080p · 30fps</div>
                  <div className="absolute bottom-2.5 right-2.5 text-[11px] text-gray-500">24ms RTT</div>
                </div>
              </div>

              <div className="bg-[#0d1b2a] rounded-lg border border-[#1e3a5f] overflow-hidden relative flex flex-col flex-1">
                <div className="flex justify-between items-center p-2.5 px-3.5 bg-black/40">
                  <span className="text-xs font-semibold text-white">Depth Camera</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded font-bold bg-red-600/30 text-red-400">● REC</span>
                    <span className="text-[10px] px-2 py-0.5 rounded font-bold bg-red-600 text-white">LIVE</span>
                  </div>
                </div>
                <div className="flex-1 min-h-[120px] flex items-center justify-center relative">
                  <div className="text-center text-gray-600">
                    <div className="text-5xl mb-2">📷</div>
                    <div className="text-xs">Depth Camera Feed</div>
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 text-[11px] text-green-400 font-mono">640x480 · 15fps</div>
                  <div className="absolute bottom-2.5 right-2.5 text-[11px] text-gray-500">18ms RTT</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Motor Status Section */}
        <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 shrink-0 shadow-sm mt-4">
          <div className="flex items-center gap-2.5 mb-4 text-sm font-medium">
            <span className="text-base">⚙️</span>
            <span>Motor Status</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {motors.map((motor, idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 border border-gray-200 text-center">
                <div className="text-[11px] text-gray-500 mb-2 uppercase tracking-wide">{motor.name}</div>
                <div className="text-2xl font-bold mb-1 text-gray-900">{motor.temp}</div>
                <span className={`text-[11px] px-2 py-0.5 rounded text-white inline-block ${getStatusColor(motor.class)}`}>
                  {motor.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
