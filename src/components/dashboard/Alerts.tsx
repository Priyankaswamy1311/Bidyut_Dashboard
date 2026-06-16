import React from 'react';
import type { RobotData } from './MonitoringDashboard';
import AlertsFeature from '../features/AlertsFeature';

interface AlertsProps {
  robotData: RobotData;
}

export default function Alerts({ robotData }: AlertsProps) {
  return (
    <div className="w-full h-full flex flex-col bg-[#F0F0F0] overflow-hidden animate-fade-in-up">
      <AlertsFeature robotData={robotData} />
    </div>
  );
}
