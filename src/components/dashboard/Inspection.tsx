import React from 'react';
import type { RobotData } from './MonitoringDashboard';
import InspectionFeature from '../features/InspectionFeature';

interface InspectionProps {
  robotData: RobotData;
}

export default function Inspection({ robotData }: InspectionProps) {
  return (
    <div className="w-full h-full flex flex-col bg-[#F0F0F0] overflow-hidden animate-fade-in-up">
      <InspectionFeature robotData={robotData} />
    </div>
  );
}
