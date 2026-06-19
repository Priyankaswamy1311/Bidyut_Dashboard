import React from 'react';
import type { RobotData } from './MonitoringDashboard';
import TeleoperationFeature from '../features/TeleoperationFeature';

interface TeleoperationProps {
  robotData: RobotData;
  userRole: 'admin' | 'operator';
}

export default function Teleoperation({ robotData, userRole }: TeleoperationProps) {
  return (
    <div className="w-full h-full flex flex-col bg-[#F0F0F0] overflow-hidden animate-fade-in-up">
      <TeleoperationFeature robotData={robotData} userRole={userRole} />
    </div>
  );
}
