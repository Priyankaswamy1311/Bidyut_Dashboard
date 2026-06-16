import DashboardLayout from '@/components/dashboard/DashboardLayout';
import type { RobotData } from '@/components/dashboard/MonitoringDashboard';

const go2Data: RobotData = {
  name: 'GO2 - Unitree',
  model: 'GO2-Pro-2025',
  runtime: '5D 12h',
  status: 'Normal',
  pluginCount: 8,
  cmiScore: 91,
  battery: 67,
  assetId: '55982147',
  firmwareVersion: '22.01.15',
  serialNumber: 'RB-2025-G02-77421',
  computePower: 7.2,
  computeUnit: 'TFLOPS',
  memoryUsage: 62.3,
  cpuFrequency: 4.8,
  cpuFreqUnit: 'GHz',
  location: 'Site Alpha',
  coordinates: '35°40′15.2″N, 139°45′30.8″E',
  pluginName: 'Lidar Sensor',
  pluginSerial: '100391',
  robotImage: '/go2.jpeg',
  lastCheck: 'Mar 10, 2025',
};

export default function GO2Monitoring() {
  return <DashboardLayout robotData={go2Data} />;
}
