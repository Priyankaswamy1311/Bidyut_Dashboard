import React from 'react';
import type { RobotData } from './MonitoringDashboard';

interface InspectionProps {
  robotData: RobotData;
}

export default function Inspection({ robotData }: InspectionProps) {
  const isG1 = robotData.name.includes('G1');
  const src = isG1 ? '/inspection_module_g1.html' : '/inspection_module_go2.html';

  return (
    <div className="w-full h-full flex flex-col bg-[#F0F0F0] overflow-hidden animate-fade-in-up">
      <iframe 
        src={src} 
        className="w-full h-full border-none flex-1"
        title={`${robotData.name} Inspection`}
      />
    </div>
  );
}
