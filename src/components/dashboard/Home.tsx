import React from 'react';
import type { RobotData } from './MonitoringDashboard';

interface HomeProps {
  robotData: RobotData;
}

export default function Home({ robotData }: HomeProps) {
  // Determine which HTML file to load based on the robot type
  // G1 robots typically have "G1" in their name or assetId
  const isG1 = robotData.name.includes('G1') || robotData.assetId.includes('G1');
  const iframeSrc = isG1 ? '/home_dashboard_g1.html' : '/home_dashboard_go2.html';

  return (
    <div className="w-full h-full bg-[#F0F0F0]">
      <iframe
        src={iframeSrc}
        className="w-full h-full border-0"
        title={`${robotData.name} Home`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
