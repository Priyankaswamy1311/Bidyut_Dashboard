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
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Form states
  const [newMissionName, setNewMissionName] = useState('');
  const [newMissionDesc, setNewMissionDesc] = useState('');
  const [newMissionTime, setNewMissionTime] = useState('');

  // Store user-created missions
  const [userAddedMissions, setUserAddedMissions] = useState<any[]>([]);
  const [userAddedSchedule, setUserAddedSchedule] = useState<any[]>([]);

  // Pause, Delete, and View More states
  const [deletedMissionIds, setDeletedMissionIds] = useState<string[]>([]);
  const [pausedMissionIds, setPausedMissionIds] = useState<string[]>([]);
  const [showAllMissions, setShowAllMissions] = useState(false);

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

  const currentRobotType = isG1 ? 'G1' : 'GO2';

  let combinedMissions = [...missions, ...userAddedMissions.filter(m => m.robotType === currentRobotType)];
  combinedMissions = combinedMissions.filter(m => !deletedMissionIds.includes(m.name + m.detail));
  combinedMissions.sort((a, b) => {
    const timeA = a.time || a.detail.split('•').pop()?.trim() || '00:00';
    const timeB = b.time || b.detail.split('•').pop()?.trim() || '00:00';
    return timeA.localeCompare(timeB);
  });

  const visibleMissions = showAllMissions ? combinedMissions : combinedMissions.slice(0, 4);

  const togglePause = (id: string) => {
    if (pausedMissionIds.includes(id)) {
      setPausedMissionIds(pausedMissionIds.filter(pid => pid !== id));
    } else {
      setPausedMissionIds([...pausedMissionIds, id]);
    }
  };

  const handleDelete = (id: string) => {
    setDeletedMissionIds([...deletedMissionIds, id]);
  };

  const combinedSchedule = [...schedule, ...userAddedSchedule.filter(s => s.robotType === currentRobotType)];
  combinedSchedule.sort((a, b) => a.time.localeCompare(b.time));

  const handleCreateMission = () => {
    if (!newMissionName || !newMissionTime) return;

    const newMission = {
      icon: '📌',
      name: newMissionName,
      detail: `${robotData.name} • ${newMissionDesc || 'Custom Task'} • ${newMissionTime}`,
      progress: 0,
      color: 'bg-gray-900',
      status: 'Queued',
      statusClass: 'bg-gray-200 text-gray-900',
      time: newMissionTime,
      robotType: currentRobotType
    };

    const newScheduleItem = {
      time: newMissionTime,
      dot: 'bg-gray-900',
      name: newMissionName,
      robot: robotData.name,
      robotType: currentRobotType
    };

    setUserAddedMissions([...userAddedMissions, newMission]);
    setUserAddedSchedule([...userAddedSchedule, newScheduleItem]);

    setIsCreateModalOpen(false);
    setNewMissionName('');
    setNewMissionDesc('');
    setNewMissionTime('');
  };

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
              {visibleMissions.map((mission, idx) => {
                const id = mission.name + mission.detail;
                const isPaused = pausedMissionIds.includes(id);
                const displayStatus = isPaused ? 'Paused' : mission.status;
                const displayClass = isPaused ? 'bg-amber-100 text-amber-800' : mission.statusClass;
                const displayColor = isPaused ? 'bg-amber-400' : mission.color;

                return (
                  <div key={idx} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0 group">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl shrink-0 shadow-sm border border-gray-200">
                      {mission.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-900 mb-0.5">{mission.name}</div>
                      <div className="text-xs text-gray-600 mb-1.5">{mission.detail}</div>
                      <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className={`h-full ${displayColor} transition-all duration-300`} style={{ width: `${mission.progress}%` }}></div>
                      </div>
                    </div>
                    
                    <div className={`text-xs px-2.5 py-1 rounded-full font-medium shrink-0 shadow-sm ${displayClass}`}>
                      {displayStatus}
                    </div>

                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => togglePause(id)} className="p-1.5 text-gray-500 hover:text-amber-600 hover:bg-white rounded-md transition-colors" title={isPaused ? "Resume Mission" : "Pause Mission"}>
                        {isPaused ? (
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                        ) : (
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                        )}
                      </button>
                      <button onClick={() => handleDelete(id)} className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-white rounded-md transition-colors" title="Delete Mission">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {combinedMissions.length > 4 && (
              <button 
                onClick={() => setShowAllMissions(!showAllMissions)}
                className="mt-3 text-sm font-medium text-gray-700 hover:text-gray-900 bg-white/50 hover:bg-white rounded-lg transition-colors w-full text-center py-2 shadow-sm border border-gray-200/50"
              >
                {showAllMissions ? "Show Less" : `View More (${combinedMissions.length - 4} more)`}
              </button>
            )}
          </div>

          {/* Right Card */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4 text-sm font-medium">
              <span>Mission Scheduler</span>
              <span className="font-mono text-gray-900 font-semibold">{realTime}</span>
            </div>

            <div className="text-sm font-semibold text-gray-900 mb-3 mt-1">Today's schedule</div>

            <div className="flex flex-col">
              {combinedSchedule.map((item, idx) => (
                <div key={idx} className="flex items-center py-2.5 border-b border-gray-100 gap-3 last:border-0">
                  <div className="text-[13px] text-gray-500 w-11 shrink-0">{item.time}</div>
                  <div className={`w-2 h-2 rounded-full shrink-0 ${item.dot}`}></div>
                  <div className="text-[13px] text-gray-900 flex-1">{item.name}</div>
                  <div className="text-[13px] text-gray-600 shrink-0">{item.robot}</div>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center justify-center gap-2 w-full p-3 mt-4 border border-gray-300 rounded-lg bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm"
            >
              <span className="text-lg leading-none">+</span>
              <span>Create Mission</span>
            </button>
          </div>
        </div>
      </div>

      {/* Create Mission Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fade-in backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-fade-in-up border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/80">
              <h3 className="text-lg font-semibold text-gray-900">Create New Mission</h3>
              <button onClick={() => setIsCreateModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Mission Name</label>
                <input 
                  type="text" 
                  value={newMissionName}
                  onChange={(e) => setNewMissionName(e.target.value)}
                  placeholder="e.g. Sector 7 Patrol" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm shadow-sm" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea 
                  value={newMissionDesc}
                  onChange={(e) => setNewMissionDesc(e.target.value)}
                  placeholder="Briefly describe the mission objectives..." 
                  rows={3} 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none text-sm shadow-sm"
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Mission Timing</label>
                <input 
                  type="time" 
                  value={newMissionTime}
                  onChange={(e) => setNewMissionTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm shadow-sm" 
                />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50/80">
              <button onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">Cancel</button>
              <button 
                onClick={handleCreateMission} 
                disabled={!newMissionName || !newMissionTime}
                className="px-5 py-2.5 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-black transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Mission
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
