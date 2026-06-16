import DashboardLayout from '@/components/dashboard/DashboardLayout';
import type { RobotData } from '@/components/dashboard/MonitoringDashboard';

const g1Data: RobotData = {
  name: 'G1 - Unitree',
  model: 'X1-Pro-2026',
  runtime: '2D 36h',
  status: 'Normal',
  pluginCount: 12,
  cmiScore: 94,
  battery: 54,
  assetId: '23988753',
  firmwareVersion: '21.02.00',
  serialNumber: 'RB-2026-A05-98214',
  computePower: 9.4,
  computeUnit: 'TFLOPS',
  memoryUsage: 48.9,
  cpuFrequency: 5.6,
  cpuFreqUnit: 'GHz',
  location: 'Mt. Olympus',
  coordinates: '18°39′24.5″N, 133°48′11.2″W',
  pluginName: 'Charger Battery',
  pluginSerial: '100238',
  robotImage: '/g1-unitree.png',
  lastCheck: 'Mar 10, 2025',
};

export default function G1Monitoring() {
  return <DashboardLayout robotData={g1Data} />;
}
