import React from 'react';
import type { RobotData } from './MonitoringDashboard';

interface TeleoperationProps {
  robotData: RobotData;
  userRole: 'admin' | 'operator';
}

export default function Teleoperation({ robotData, userRole }: TeleoperationProps) {
  const isG1 = robotData.name.includes('G1');
  const src = isG1 ? `/teleoperation_g1.html?role=${userRole}` : `/teleoperation_go2.html?role=${userRole}`;

  return (
    <div className="w-full h-full flex flex-col bg-[#F0F0F0] overflow-hidden animate-fade-in-up">
      <iframe 
        src={src} 
        className="w-full h-full border-none flex-1"
        title={`${robotData.name} Teleoperation`}
      />
    </div>
  );
}
