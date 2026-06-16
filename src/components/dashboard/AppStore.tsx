import React from 'react';
import type { RobotData } from './MonitoringDashboard';
import SkillCenter from '../features/SkillCenter';

interface AppStoreProps {
  robotData: RobotData;
}

export default function AppStore({ robotData }: AppStoreProps) {
  return (
    <div className="w-full h-full flex flex-col bg-[#F0F0F0] overflow-hidden animate-fade-in-up">
      <SkillCenter robotData={robotData} />
    </div>
  );
}
