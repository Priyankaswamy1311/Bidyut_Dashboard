import React, { useState, useEffect } from 'react';
import type { RobotData } from '../dashboard/MonitoringDashboard';

interface MissionFeatureProps {
  robotData: RobotData;
}

export default function MissionFeature({ robotData }: MissionFeatureProps) {
  const isG1 = robotData.name.includes('G1');
  const robotType = isG1 ? 'G1' : 'GO2';
  const hubTitle = isG1 ? 'Humanoid Mission Hub' : 'Mission Center';

  const [realDate, setRealDate] = useState('');
  const [realTime, setRealTime] = useState('');

  useEffect(() => {
    setRealDate(new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
    const updateTime = () => setRealTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const g1Missions = [
    { icon: '🤖', name: 'G1-Humanoid-01', detail: 'G1-Humanoid-01 • Service • 09:15', progress: 65, color: 'bg-gray-900', status: 'Running', statusClass: 'bg-gray-900 text-white' },
    { icon: '🔍', name: 'G1-Humanoid-02', detail: 'G1-Humanoid-02 • Inspection • 09:30', progress: 75, color: 'bg-gray-900', status: 'Running', statusClass: 'bg-gray-900 text-white' },
    { icon: '👥', name: 'G1-Fleet-Scan', detail: 'G1-Fleet-Scan • Monitoring • 11:00', progress: 80, color: 'bg-gray-900', status: 'Queued', statusClass: 'bg-gray-200 text-gray-900' },
    { icon: '🤖', name: 'G1-Humanoid-03', detail: 'G1-Humanoid-03 • Skill-Check • 14:00', progress: 0, color: 'bg-gray-900', status: 'Queued', statusClass: 'bg-gray-200 text-gray-900' }
  ];

  const go2Missions = [
    { icon: '🎮', name: 'Inspection Route C', detail: 'GO2-Dog-01 • Inspection • 09:15', progress: 65, color: 'bg-gray-900', status: 'Running', statusClass: 'bg-gray-900 text-white' },
    { icon: '🛡️', name: 'Patrol Route A', detail: 'GO2-Dog-01 • Patrol • 09:30', progress: 35, color: 'bg-gray-900', status: 'Running', statusClass: 'bg-gray-900 text-white' },
    { icon: '📦', name: 'Warehouse Scan', detail: 'GO2-Dog-02 • Monitoring • 11:00', progress: 0, color: 'bg-gray-900', status: 'Queued', statusClass: 'bg-gray-200 text-gray-900' },
    { icon: '📹', name: 'Area Security Check', detail: 'GO2-Dog-03 • Patrol • 14:00', progress: 0, color: 'bg-gray-900', status: 'Queued', statusClass: 'bg-gray-200 text-gray-900' }
  ];

  const g1Schedule = [
    { time: '08:00', dot: 'bg-green-500', name: 'System Diagnostics (all G1 types)', robot: 'G1-Humanoid-01' },
    { time: '09:15', dot: 'bg-gray-900', name: 'Routine Patrolling', robot: 'G1-Humanoid-02' },
    { time: '09:30', dot: 'bg-gray-900', name: 'Object Sorting', robot: 'G1-Humanoid-02' },
    { time: '11:00', dot: 'bg-gray-400', name: 'Data Transfer', robot: 'G1-Humanoid-02' },
    { time: '12:00', dot: 'bg-gray-400', name: 'Service Check', robot: 'G1-Humanoid-03' },
    { time: '18:00', dot: 'bg-gray-400', name: 'Standby Mode', robot: 'G1-Humanoid-03' }
  ];

  const go2Schedule = [
    { time: '08:00', dot: 'bg-green-500', name: 'Inspection Route', robot: 'GO2-Dog-01' },
    { time: '09:15', dot: 'bg-gray-900', name: 'Inspection Route C', robot: 'GO2-Dog-01' },
    { time: '09:30', dot: 'bg-gray-900', name: 'Patrol Route A', robot: 'GO2-Dog-01' },
    { time: '11:00', dot: 'bg-gray-400', name: 'Warehouse Scan', robot: 'GO2-Dog-02' },
    { time: '12:00', dot: 'bg-gray-400', name: 'Lunch Patrol', robot: 'GO2-Dog-01' },
    { time: '18:00', dot: 'bg-gray-400', name: 'Return To Dock', robot: 'All GO2s' }
  ];

  const missions = isG1 ? g1Missions : go2Missions;
  const schedule = isG1 ? g1Schedule : go2Schedule;

  return (
    <div className="w-full h-full bg-white flex justify-center items-start p-10 overflow-y-auto text-gray-900">
      <div className="w-full max-w-6xl">
        <div className="mb-6">
          <h1 className="text-[22px] font-semibold text-gray-900 flex items-center gap-2">
            {hubTitle}
            {isG1 && <span className="bg-gray-200 text-gray-600 text-xs px-2 py-0.5 rounded-full font-medium">G1</span>}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left Card */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4 text-sm font-medium">
              <span>Active & Scheduled Missions</span>
              <span className="font-mono text-gray-900 font-semibold">{realDate}</span>
            </div>

            <div className="flex flex-col gap-3">
              {missions.map((mission, idx) => (
                <div key={idx} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl shrink-0 shadow-sm border border-gray-200">
                    {mission.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-900 mb-0.5">{mission.name}</div>
                    <div className="text-xs text-gray-600 mb-1.5">{mission.detail}</div>
                    <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className={`h-full ${mission.color} transition-all duration-300`} style={{ width: `${mission.progress}%` }}></div>
                    </div>
                  </div>
                  <div className={`text-xs px-2.5 py-1 rounded-full font-medium shrink-0 shadow-sm ${mission.statusClass}`}>
                    {mission.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4 text-sm font-medium">
              <span>Mission Scheduler</span>
              <span className="font-mono text-gray-900 font-semibold">{realTime}</span>
            </div>

            <div className="text-sm font-semibold text-gray-900 mb-3 mt-1">Today's schedule</div>

            <div className="flex flex-col">
              {schedule.map((item, idx) => (
                <div key={idx} className="flex items-center py-2.5 border-b border-gray-100 gap-3 last:border-0">
                  <div className="text-[13px] text-gray-500 w-11 shrink-0">{item.time}</div>
                  <div className={`w-2 h-2 rounded-full shrink-0 ${item.dot}`}></div>
                  <div className="text-[13px] text-gray-900 flex-1">{item.name}</div>
                  <div className="text-[13px] text-gray-600 shrink-0">{item.robot}</div>
                </div>
              ))}
            </div>

            <button className="flex items-center justify-center gap-2 w-full p-3 mt-4 border border-gray-300 rounded-lg bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm">
              <span className="text-lg leading-none">+</span>
              <span>Create Mission</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
