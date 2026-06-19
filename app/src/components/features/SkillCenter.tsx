import React from 'react';
import type { RobotData } from '../dashboard/MonitoringDashboard';

interface SkillCenterProps {
  robotData: RobotData;
}

export default function SkillCenter({ robotData }: SkillCenterProps) {
  const isG1 = robotData.name.includes('G1');

  const handleInstall = () => {
    // Post message to parent to trigger inspection mode as per legacy html logic
    window.postMessage('open_inspection', '*');
  };

  const g1Skills = [
    { id: 1, icon: '🤖', title: 'Human Face & Emotion Detection', version: 'v2.1 • G1' },
    { id: 2, icon: '⚙️', title: 'Advanced Bipedal Balance', version: 'v1.9 • G1' },
    { id: 3, icon: '🦾', title: 'Haptic Manipulation', version: 'v4.0 • G1' },
    { id: 4, icon: '🗺️', title: 'Adaptive Navigation', version: 'v1.5 • G1' }
  ];

  const go2Skills = [
    { id: 1, icon: '📷', title: 'Surveillance Drone Integration', version: 'v1.2 • GO2' },
    { id: 2, icon: '🔍', title: 'Inspection Patrol', version: 'v1.8 • GO2' },
    { id: 3, icon: '👣', title: 'Follow Human', version: 'v3.0 • GO2' },
    { id: 4, icon: '📦', title: 'Warehouse Monitor', version: 'v1.2 • GO2' }
  ];

  const skills = isG1 ? g1Skills : go2Skills;

  return (
    <div className="w-full h-full bg-white p-10 overflow-y-auto">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {isG1 ? 'G1 Skill Center' : 'GO2 Skill Center'}
          </h1>
        </div>

        <div className="mt-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skills.map((skill) => (
              <div 
                key={skill.id} 
                className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-300 flex flex-col gap-3.5 shadow-sm"
              >
                <div className="flex gap-3.5">
                  <div className="w-[72px] h-[72px] rounded-xl bg-white flex items-center justify-center text-4xl shrink-0 border border-gray-300 shadow-sm">
                    {skill.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-base font-semibold text-gray-900 leading-tight mb-1">
                      {skill.title}
                    </div>
                    <div className="text-[13px] text-gray-900 font-medium">
                      {skill.version}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={handleInstall}
                  className="w-full py-2.5 px-4 rounded-full border border-gray-300 bg-white text-gray-900 text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors hover:bg-slate-50 shadow-sm"
                >
                  <span className="text-lg">⬇️</span>
                  <span>Install</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
