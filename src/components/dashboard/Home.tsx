import React from 'react';
import type { RobotData } from './MonitoringDashboard';
import HomeDashboardFeature from '../features/HomeDashboardFeature';

interface HomeProps {
  robotData: RobotData;
}

export default function Home({ robotData }: HomeProps) {
  return (
    <div className="w-full h-full bg-[#F0F0F0]">
      <HomeDashboardFeature robotData={robotData} />
    </div>
  );
}
