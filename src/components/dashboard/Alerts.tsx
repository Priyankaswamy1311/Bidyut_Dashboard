import React from 'react';
import type { RobotData } from './MonitoringDashboard';

interface AlertsProps {
  robotData: RobotData;
}

export default function Alerts({ robotData }: AlertsProps) {
  const isG1 = robotData.name.includes('G1');
  const src = isG1 ? '/alert_center_g1.html' : '/alert_center_go2.html';

  return (
    <div className="w-full h-full flex flex-col bg-[#F0F0F0] overflow-hidden animate-fade-in-up">
      <iframe 
        src={src} 
        className="w-full h-full border-none flex-1"
        title={`${robotData.name} Alert Center`}
      />
    </div>
  );
}
