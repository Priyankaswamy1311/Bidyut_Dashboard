import React from 'react';
import type { RobotData } from './MonitoringDashboard';
import MissionFeature from '../features/MissionFeature';

interface MissionCenterProps {
  robotData: RobotData;
}

export default function MissionCenter({ robotData }: MissionCenterProps) {
  return (
    <div className="w-full h-full flex flex-col bg-[#F0F0F0] overflow-hidden animate-fade-in-up">
      <MissionFeature robotData={robotData} />
    </div>
  );
}
