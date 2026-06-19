import React from 'react';
import type { RobotData } from '../dashboard/MonitoringDashboard';

interface HomeDashboardFeatureProps {
  robotData: RobotData;
}

export default function HomeDashboardFeature({ robotData }: HomeDashboardFeatureProps) {
  const isG1 = robotData.name.includes('G1');
  const robotType = isG1 ? 'G1' : 'GO2';
  const fleetName = isG1 ? 'G1-Humanoid' : 'GO2-Dog';
  
  const robots = [
    { name: `${fleetName}-01`, status: 'Online', statusClass: 'status-online bg-gray-200 text-gray-900', dotClass: 'bg-gray-900', battery: 78, batteryClass: 'bg-gray-900', mission: isG1 ? 'Inspection Route' : 'Patrol Route A', missionClass: 'bg-gray-200 text-gray-900', location: 'Zone B' },
    { name: `${fleetName}-02`, status: 'Online', statusClass: 'status-online bg-gray-200 text-gray-900', dotClass: 'bg-gray-900', battery: 62, batteryClass: 'bg-gray-900', mission: isG1 ? 'Service Task' : 'Warehouse Scan', missionClass: 'bg-gray-200 text-gray-900', location: 'Home' },
    { name: `${fleetName}-03`, status: 'Offline', statusClass: 'status-offline bg-gray-200 text-gray-500', dotClass: 'bg-gray-400', battery: 0, batteryClass: 'bg-gray-300', mission: '—', missionClass: 'bg-gray-100 text-gray-400', location: '—' },
  ];

  return (
    <div className="w-full h-full bg-white flex flex-col p-5 overflow-y-auto text-gray-900">
      <div className="max-w-[1400px] mx-auto w-full flex flex-col h-full gap-4">
        
        {/* Top Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 shrink-0">
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 shadow-sm">
            <div className="text-xs text-gray-600 mb-2">Total Robots</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">3</div>
            <div className="text-xs text-gray-600">{robotType} x3</div>
          </div>
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 shadow-sm">
            <div className="text-xs text-gray-600 mb-2">Online</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">2</div>
            <div className="text-xs text-gray-600">67% fleet ready</div>
          </div>
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 shadow-sm">
            <div className="text-xs text-gray-600 mb-2">Active Missions</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">2</div>
            <div className="text-xs text-gray-600">Running now</div>
          </div>
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 shadow-sm">
            <div className="text-xs text-gray-600 mb-2">Alerts</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">4</div>
            <div className="text-xs text-gray-600">1 critical</div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
          {/* Robot Fleet Status */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl border border-gray-200 p-5 overflow-y-auto shadow-sm flex flex-col">
            <div className="flex items-center gap-2.5 mb-4 text-sm font-medium text-gray-800 shrink-0">
              <span className="text-base">🤖</span>
              <span>{robotType} Fleet Status</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="p-2.5 px-3 text-xs text-gray-600 font-medium border-b border-gray-300">Robot</th>
                    <th className="p-2.5 px-3 text-xs text-gray-600 font-medium border-b border-gray-300">Status</th>
                    <th className="p-2.5 px-3 text-xs text-gray-600 font-medium border-b border-gray-300">Battery</th>
                    <th className="p-2.5 px-3 text-xs text-gray-600 font-medium border-b border-gray-300">Mission</th>
                    <th className="p-2.5 px-3 text-xs text-gray-600 font-medium border-b border-gray-300">Location</th>
                  </tr>
                </thead>
                <tbody>
                  {robots.map((robot, idx) => (
                    <tr key={idx} className="border-b border-gray-200 last:border-0">
                      <td className="p-3 text-[13px] font-semibold text-gray-900 flex items-center gap-2 whitespace-nowrap">
                        <span className="text-base">🤖</span>
                        {robot.name}
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${robot.statusClass}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${robot.dotClass}`}></span>
                          {robot.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] text-gray-500 w-8">{robot.battery}%</span>
                          <div className="w-16 h-1.5 bg-gray-300 rounded-full overflow-hidden">
                            <div className={`h-full ${robot.batteryClass}`} style={{ width: `${robot.battery}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className={`inline-block px-2.5 py-0.5 rounded text-[11px] font-medium whitespace-nowrap ${robot.missionClass}`}>
                          {robot.mission}
                        </span>
                      </td>
                      <td className="p-3 text-[13px] text-gray-500">{robot.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Active Alerts */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl border border-gray-200 p-5 overflow-y-auto shadow-sm flex flex-col">
            <div className="flex items-center gap-2.5 mb-4 text-sm font-medium text-gray-800 shrink-0">
              <span className="text-base">🔔</span>
              <span>Active Alerts</span>
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-3 p-3.5 rounded-lg border-l-4 border-l-gray-900 bg-white shadow-sm">
                <div className="w-8 h-8 rounded-md bg-gray-200 flex items-center justify-center font-bold text-gray-900 shrink-0">!</div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-gray-900 mb-0.5 truncate">Joint Torque Limit Exceeded</div>
                  <div className="text-xs text-gray-500 truncate">Just now · {fleetName}-01 · Right Knee</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-lg border-l-4 border-l-gray-500 bg-white shadow-sm">
                <div className="w-8 h-8 rounded-md bg-gray-200 flex items-center justify-center font-bold text-gray-600 shrink-0">i</div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-gray-900 mb-0.5 truncate">Battery Low — {fleetName}-02</div>
                  <div className="text-xs text-gray-500 truncate">5 min ago · {fleetName}-02 · 18% remaining</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-lg border-l-4 border-l-gray-500 bg-white shadow-sm">
                <div className="w-8 h-8 rounded-md bg-gray-200 flex items-center justify-center font-bold text-gray-600 shrink-0">i</div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-gray-900 mb-0.5 truncate">IMU Drift Detected</div>
                  <div className="text-xs text-gray-500 truncate">8 min ago · {fleetName}-01 · 3.2° drift</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-lg border-l-4 border-l-gray-500 bg-white shadow-sm">
                <div className="w-8 h-8 rounded-md bg-gray-200 flex items-center justify-center font-bold text-gray-600 shrink-0">i</div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-gray-900 mb-0.5 truncate">Network Latency Spike</div>
                  <div className="text-xs text-gray-500 truncate">12 min ago · {fleetName}-01 · 180ms</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 shrink-0">
          {/* Network Health */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 shadow-sm flex flex-col">
            <div className="flex items-center gap-2.5 mb-4 text-sm font-medium text-gray-800">
              <span className="text-base">📡</span>
              <span>Network Health</span>
            </div>
            <div className="grid grid-cols-2 gap-3 flex-1">
              <div className="bg-white rounded-lg p-4 border border-gray-300 text-center flex flex-col justify-center shadow-sm">
                <div className="text-xs text-gray-500 mb-2">Latency</div>
                <div className="text-2xl font-bold text-gray-900 mb-0.5">24</div>
                <div className="text-[11px] text-gray-500 mb-2">ms</div>
                <div><span className="inline-block px-2.5 py-0.5 rounded bg-gray-200 text-gray-900 text-[11px] font-semibold">Good</span></div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-300 text-center flex flex-col justify-center shadow-sm">
                <div className="text-xs text-gray-500 mb-2">Packet Loss</div>
                <div className="text-2xl font-bold text-gray-900 mb-0.5">0</div>
                <div className="text-[11px] text-gray-500 mb-2">%</div>
                <div><span className="inline-block px-2.5 py-0.5 rounded bg-gray-200 text-gray-900 text-[11px] font-semibold">Normal</span></div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-300 text-center flex flex-col justify-center shadow-sm">
                <div className="text-xs text-gray-500 mb-2">Bandwidth</div>
                <div className="text-2xl font-bold text-gray-900 mb-0.5">102</div>
                <div className="text-[11px] text-gray-500 mb-2">Mbps</div>
                <div><span className="inline-block px-2.5 py-0.5 rounded bg-gray-200 text-gray-900 text-[11px] font-semibold">Strong</span></div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-300 text-center flex flex-col justify-center shadow-sm">
                <div className="text-xs text-gray-500 mb-2">Signal</div>
                <div className="text-2xl font-bold text-gray-900 mb-0.5">-45</div>
                <div className="text-[11px] text-gray-500 mb-2">dBm</div>
                <div><span className="inline-block px-2.5 py-0.5 rounded bg-gray-200 text-gray-900 text-[11px] font-semibold">Excellent</span></div>
              </div>
            </div>
          </div>

          {/* Telemetry Feed */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 shadow-sm flex flex-col">
            <div className="flex items-center gap-2.5 mb-4 text-sm font-medium text-gray-800">
              <span className="text-base">📊</span>
              <span>Telemetry Feed</span>
            </div>
            <div className="bg-white rounded-lg border border-gray-300 flex-1 min-h-[200px] relative overflow-hidden shadow-inner">
              <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                <path d="M0,60 Q50,55 100,58 T200,52 T300,56 T400,50" fill="none" stroke="#f97316" strokeWidth="2" opacity="0.8" />
                <path d="M0,120 Q50,130 100,125 T200,140 T300,135 T400,145" fill="none" stroke="#fb923c" strokeWidth="2" opacity="0.8" />
              </svg>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
