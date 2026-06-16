import React from 'react';
import type { RobotData } from './MonitoringDashboard';

interface AppStoreProps {
  robotData: RobotData;
}

export default function AppStore({ robotData }: AppStoreProps) {
  const isG1 = robotData.name.includes('G1');
  const src = isG1 ? '/g1_skill_center.html' : '/go2_skill_center.html';

  return (
    <div className="w-full h-full flex flex-col bg-[#F0F0F0] overflow-hidden animate-fade-in-up">
      <iframe 
        src={src} 
        className="w-full h-full border-none flex-1"
        title={`${robotData.name} App Store`}
      />
    </div>
  );
}
