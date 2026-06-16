import React from 'react';
import type { RobotData } from './MonitoringDashboard';

interface MissionCenterProps {
  robotData: RobotData;
}

export default function MissionCenter({ robotData }: MissionCenterProps) {
  const isG1 = robotData.name.includes('G1');
  const src = isG1 ? '/mission_hub_g1.html' : '/mission_center_go2.html';

  return (
    <div className="w-full h-full flex flex-col bg-[#F0F0F0] overflow-hidden animate-fade-in-up">
      <iframe 
        src={src} 
        className="w-full h-full border-none flex-1"
        title={`${robotData.name} Mission Center`}
      />
    </div>
  );
}
