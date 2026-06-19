import { useEffect, useState } from 'react';
import {
  Clock, CheckCircle, Plug, BarChart3, Download, MoreHorizontal, Settings, ArrowUpRight, LogOut,
  Activity, Cpu, HardDrive, Thermometer, AlertTriangle, Wifi, Camera, Zap
} from 'lucide-react';
import DotMatrix from './DotMatrix';
import LocationGlobe from './LocationGlobe';
import RobotPlatform from './RobotPlatform';

interface RobotData {
  name: string;
  model: string;
  runtime: string;
  status: string;
  pluginCount: number;
  cmiScore: number;
  battery: number;
  assetId: string;
  firmwareVersion: string;
  serialNumber: string;
  computePower: number;
  computeUnit: string;
  memoryUsage: number;
  cpuFrequency: number;
  cpuFreqUnit: string;
  location: string;
  coordinates: string;
  pluginName: string;
  pluginSerial: string;
  robotImage: string;
  lastCheck: string;
}

interface MonitoringDashboardProps {
  robotData: RobotData;
}

function AnimatedNumber({ value, duration = 800 }: { value: number; duration?: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * eased * 10) / 10);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value, duration]);

  return <span>{displayValue}</span>;
}

export default function MonitoringDashboard({ robotData }: MonitoringDashboardProps) {
  const cmiChartData = [3, 6, 4, 7, 5, 8, 6, 4, 7, 5, 3, 6, 8, 5];
  const cpuChartData = [2, 4, 6, 3, 7, 5, 4, 6, 8, 3, 5, 7, 4, 6];

  return (
    <div className="h-full w-full overflow-hidden bg-transparent p-4 flex flex-col font-sans">

      {/* Main Content Area */}
      <div className="flex flex-col gap-4 flex-1 min-h-0">
        
        {/* Top Section - 65% */}
        <div className="flex gap-4 h-[65%] min-h-0 w-full">
          {/* Left Column - 60% */}
          <div className="w-[60%] flex flex-col gap-4 h-full min-h-0">
            {/* Condition Monitoring Card */}
            <div className="bg-white rounded-2xl p-5 card-hover animate-fade-in-up stagger-1 flex-1 flex flex-col min-h-0">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h2 className="text-sm font-semibold text-gray-900">Condition Monitoring Index</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Last Check · {robotData.lastCheck}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-all active:scale-90">
                    <BarChart3 className="w-4 h-4 text-gray-500" />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-all active:scale-90">
                    <Download className="w-4 h-4 text-gray-500" />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-all active:scale-90">
                    <MoreHorizontal className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 mb-4 shrink-0">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-medium text-gray-500">Runtime</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{robotData.runtime}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <CheckCircle className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-medium text-gray-500">Status</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{robotData.status}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Plug className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-medium text-gray-500">Plugin Count</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{robotData.pluginCount}</p>
                </div>
              </div>

              {/* Main Content Area (DotMatrix + Predictive Maintenance) */}
              <div className="flex-1 flex gap-4 min-h-0">
                <div className="w-[45%] flex flex-col justify-end border-r border-gray-100 pr-4">
                  <DotMatrix columns={14} rows={8} data={cmiChartData} variant="blue" className="mb-2 flex-1 min-h-0" />
                  <div className="flex items-baseline gap-2 mt-auto shrink-0">
                    <span className="text-5xl font-black tracking-tighter text-gray-900 leading-none">
                      <AnimatedNumber value={robotData.cmiScore} />
                    </span>
                    <span className="text-lg font-bold text-gray-500">CMI</span>
                  </div>
                </div>
                
                <div className="w-[55%] flex flex-col pl-2 min-h-0">
                  <div className="flex items-center gap-2 mb-3 shrink-0">
                    <AlertTriangle className="w-4 h-4 text-gray-500" />
                    <h3 className="text-sm font-semibold text-gray-900">Predictive Maintenance</h3>
                  </div>
                  <div className="flex flex-col gap-3 overflow-y-auto pr-2 scrollbar-thin">
                    {[
                      { label: 'Battery Aging',       pct: 82, note: 'Est. 280 cycles remaining', ok: true  },
                      { label: 'Right Shoulder Wear', pct: 35, note: 'Schedule maint. in ~50h',   ok: false },
                      { label: 'Sensor Degradation',  pct: 90, note: 'All sensors nominal',        ok: true  },
                      { label: 'Comm Issues',         pct: 98, note: 'Zero packet loss recorded',  ok: true  },
                    ].map(({ label, pct, note, ok }) => (
                      <div key={label} className="mb-1 last:mb-0">
                        <div className="flex items-start justify-between mb-1 gap-2">
                          <span className="text-xs font-medium text-gray-700 leading-tight">{label}</span>
                          <span className="text-[10px] text-gray-400 text-right shrink-0">{note}</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-700 ${ok ? 'bg-gray-600' : 'bg-orange-400'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row - Plugin + Location */}
            <div className="flex gap-4 h-[130px] shrink-0">
              {/* Plugin Card + Sensor Status */}
              <div className="bg-white rounded-2xl p-4 card-hover animate-fade-in-up stagger-2 flex items-center w-1/2 overflow-hidden">
                <div className="w-[45%] flex flex-col items-center justify-center border-r border-gray-100 pr-2 h-full">
                  <div className="relative w-14 h-14 flex items-center justify-center mb-1">
                    <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                      <path
                        className="text-gray-200"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                      />
                      <path
                        className="text-gray-600"
                        strokeDasharray={`${(17 / 31) * 100}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                      />
                    </svg>
                    <div className="absolute flex items-baseline font-bold text-gray-800">
                      <span className="text-lg">17</span>
                      <span className="text-[9px] text-gray-400">/31</span>
                    </div>
                  </div>
                  <p className="text-[10px] font-semibold text-gray-900 text-center leading-tight">
                    Plugin 1<br/>{robotData.pluginSerial}
                  </p>
                </div>
                <div className="w-[55%] pl-3 flex flex-col h-full">
                  <div className="flex items-center gap-1.5 mb-2 shrink-0">
                    <Camera className="w-3.5 h-3.5 text-gray-500" />
                    <h3 className="text-[11px] font-semibold text-gray-900">Sensor Status</h3>
                  </div>
                  <div className="flex flex-col flex-wrap gap-x-1 gap-y-1 overflow-x-auto h-full scrollbar-thin content-start">
                    {(['Front Cam','Rear Cam','Depth Cam','Thermal Cam','LiDAR','IMU','GPS'] as const).map((sensor) => (
                      <div key={sensor} className="flex items-center gap-1 w-[48%]">
                        <Wifi className="w-2.5 h-2.5 text-gray-400 shrink-0" />
                        <span className="text-[9px] font-medium text-gray-700 whitespace-nowrap overflow-hidden text-ellipsis">{sensor}</span>
                        <div className="ml-auto w-1 h-1 rounded-full bg-gray-600 shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Location Card + Current Temp */}
              <div className="bg-gradient-to-br from-[#E5E7EB] to-[#9CA3AF] rounded-2xl p-4 card-hover animate-fade-in-up stagger-3 relative overflow-hidden flex flex-col justify-center w-1/2">
                <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-0 opacity-50">
                  <svg className="relative block w-full h-[60px] text-black" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
                    <path fill="currentColor" fillOpacity="0.03" d="M0,224L60,213.3C120,203,240,181,360,176C480,171,600,181,720,197.3C840,213,960,235,1080,224C1200,213,1320,171,1380,149.3L1440,128L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
                    <path fill="currentColor" fillOpacity="0.05" d="M0,128L60,149.3C120,171,240,213,360,213.3C480,213,600,171,720,165.3C840,160,960,192,1080,208C1200,224,1320,224,1380,224L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
                  </svg>
                </div>
                <div className="relative z-10 flex justify-between items-start h-full">
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <h3 className="text-xs font-semibold text-gray-900">Location</h3>
                      <p className="text-[9px] text-gray-600 mb-0.5">Last Check · 10s ago</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 leading-tight">{robotData.location}</p>
                      <p className="text-[9px] text-gray-700 max-w-[120px]">{robotData.coordinates}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-white/40 backdrop-blur-sm w-fit px-2 py-0.5 rounded flex-shrink-0 mt-1">
                      <Thermometer className="w-3 h-3 text-gray-800" />
                      <span className="text-xs font-bold text-gray-900">42°C</span>
                      <span className="text-[9px] text-gray-700 font-medium ml-1">Current</span>
                    </div>
                  </div>
                  <div className="w-16 h-16 pointer-events-auto shrink-0 self-end relative z-20">
                    <LocationGlobe />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - 40% */}
          <div className="w-[40%] flex flex-col gap-4 h-full min-h-0">
            {/* Robot Info Card */}
            <div className="bg-white rounded-2xl p-5 card-hover animate-fade-in-up stagger-2 relative flex-1 flex flex-col min-h-0 overflow-hidden">
              <div className="flex items-start justify-between mb-1 relative z-20">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{robotData.name}</h2>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse-gentle" />
                    <span className="text-xs text-gray-500">{robotData.battery}%</span>
                  </div>
                </div>
              </div>

              <div className="absolute right-0 top-0 bottom-0 w-[45%] z-10 mix-blend-multiply flex justify-center items-center pointer-events-none">
                <RobotPlatform />
                <img
                  src={robotData.robotImage}
                  alt={robotData.name}
                  className="w-full h-full object-contain relative z-10 scale-90"
                />
              </div>

              <div className="flex flex-wrap gap-2 mt-2 mb-2 pr-32 relative z-20 shrink-0">
                <span className="info-pill text-[9px] px-2.5 py-1 bg-gray-50 rounded-full border border-gray-200">
                  ID: {robotData.assetId}
                </span>
                <span className="info-pill text-[9px] px-2.5 py-1 bg-gray-50 rounded-full border border-gray-200">
                  {robotData.model}
                </span>
                <span className="info-pill text-[9px] px-2.5 py-1 bg-gray-50 rounded-full border border-gray-200">
                  FW: {robotData.firmwareVersion}
                </span>
              </div>

              <div className="flex items-center gap-1.5 mb-2 relative z-20">
                <div className="w-1 h-1 rounded-full bg-green-500" />
                <p className="text-[10px] text-gray-500 line-clamp-1 max-w-[60%]">
                  Compute performance is operating within expected parameters.
                </p>
              </div>

              <div className="mt-auto relative z-20 shrink-0">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black tracking-tight text-gray-900">
                    <AnimatedNumber value={robotData.computePower} />
                  </span>
                  <span className="text-sm font-bold text-gray-500">{robotData.computeUnit}</span>
                </div>
                <p className="text-xs font-medium text-gray-400 mt-0.5 mb-2">Computer Power</p>
                <div className="h-12 w-full max-w-[200px]">
                  <DotMatrix columns={12} rows={5} data={cpuChartData} variant="mixed" className="h-full w-full" />
                </div>
              </div>
            </div>

            {/* Bottom Row - Memory + CPU */}
            <div className="flex gap-4 h-[130px] shrink-0">
              {/* Memory Usage + Motor Status */}
              <div className="bg-white rounded-2xl p-3 card-hover animate-fade-in-up stagger-4 flex flex-col w-1/2">
                <div className="flex justify-between items-start mb-2 shrink-0">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black tracking-tight text-gray-900">
                        <AnimatedNumber value={robotData.memoryUsage} />
                      </span>
                      <span className="text-xs font-bold text-gray-500">%</span>
                    </div>
                    <p className="text-[9px] font-medium text-gray-400">Memory Usage</p>
                  </div>
                  <div className="flex items-center gap-1 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">
                    <Settings className="w-2.5 h-2.5 text-gray-500" />
                    <span className="text-[8px] font-semibold text-gray-700">Motor Status</span>
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto scrollbar-thin pr-1">
                  <table className="w-full text-[8px]">
                    <thead className="sticky top-0 bg-white">
                      <tr className="text-gray-400 border-b border-gray-50">
                        <th className="text-left pb-0.5 font-medium">Joint</th>
                        <th className="text-right pb-0.5 font-medium">Torq</th>
                        <th className="text-right pb-0.5 font-medium">Temp</th>
                        <th className="text-center pb-0.5 font-medium">Stat</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { joint: 'L Knee', torque: '12.9', temp: '42°', ok: true },
                        { joint: 'R Knee', torque: '11.9', temp: '44°', ok: true },
                        { joint: 'L Shldr', torque: '8.1', temp: '38°', ok: true },
                        { joint: 'R Shldr', torque: '8.4', temp: '51°', ok: false },
                        { joint: 'Waist', torque: '15.2', temp: '46°', ok: true },
                      ].map((m) => (
                        <tr key={m.joint} className="border-b border-gray-50 last:border-0">
                          <td className="py-0.5 text-gray-700 font-medium">{m.joint}</td>
                          <td className="py-0.5 text-right text-gray-600">{m.torque}</td>
                          <td className="py-0.5 text-right text-gray-600">{m.temp}</td>
                          <td className="py-0.5 text-center">
                            <span className={`inline-block w-1.5 h-1.5 rounded-full ${m.ok ? 'bg-gray-400' : 'bg-orange-400'}`} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* CPU Frequency + System Health */}
              <div className="bg-gradient-to-br from-[#E5E7EB] to-[#9CA3AF] rounded-2xl p-3 card-hover animate-fade-in-up stagger-5 flex flex-col relative w-1/2">
                <div className="flex justify-between items-start mb-2 shrink-0">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black tracking-tight text-gray-900">
                        <AnimatedNumber value={robotData.cpuFrequency} />
                      </span>
                      <span className="text-xs font-bold text-gray-700">{robotData.cpuFreqUnit}</span>
                    </div>
                    <p className="text-[9px] font-medium text-gray-600">CPU Frequency</p>
                  </div>
                  <div className="flex items-center gap-1 bg-white/40 backdrop-blur-sm px-1.5 py-0.5 rounded">
                    <Activity className="w-2.5 h-2.5 text-gray-800" />
                    <span className="text-[8px] font-semibold text-gray-900">Sys Health</span>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto scrollbar-thin pr-1">
                  {[
                    { label: 'Bat', icon: Zap, value: robotData.battery, unit: '%' },
                    { label: 'CPU', icon: Cpu, value: 34, unit: '%' },
                    { label: 'RAM', icon: HardDrive, value: robotData.memoryUsage, unit: '%' },
                    { label: 'Disk', icon: HardDrive, value: 45, unit: '%' },
                  ].map(({ label, icon: Icon, value, unit }) => (
                    <div key={label} className="mb-1.5 last:mb-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <div className="flex items-center gap-1">
                          <Icon className="w-2.5 h-2.5 text-gray-700" />
                          <span className="text-[8px] font-medium text-gray-800">{label}</span>
                        </div>
                        <span className="text-[8px] font-bold text-gray-900">{value}{unit}</span>
                      </div>
                      <div className="w-full h-1 bg-gray-300/50 rounded-full overflow-hidden">
                        <div className="h-full bg-gray-800 rounded-full" style={{ width: `${value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - 35% (Teleoperation & Go2 Gestures) */}
        <div className="flex gap-4 h-[35%] min-h-0 w-full animate-fade-in-up stagger-6">
          
          {/* Teleoperation */}
          <div className="w-[60%] bg-gradient-to-br from-[#E5E7EB] to-[#9CA3AF] rounded-2xl p-4 flex flex-col min-h-0 relative overflow-hidden shadow-sm card-hover">
            <h2 className="text-sm font-semibold text-gray-900 mb-3 relative z-10">Teleoperation</h2>
            
            <div className="flex gap-6 flex-1 min-h-0 relative z-10">
              {/* D-Pad Left Side */}
              <div className="w-[55%] flex items-center justify-center">
                <div className="grid grid-cols-5 gap-1.5 w-full max-w-[320px]">
                  {/* Row 1 */}
                  <div className="col-start-3">
                    <button className="w-full aspect-square bg-white border border-gray-200 hover:bg-gray-50 shadow-sm hover:shadow-md rounded-lg flex flex-col items-center justify-center transition-all active:scale-95 group">
                      <span className="text-[10px] font-bold text-gray-800 group-hover:text-black">Forward</span>
                      <span className="text-[8px] font-medium text-gray-500 group-hover:text-gray-700">W / Up</span>
                    </button>
                  </div>
                  {/* Row 2 */}
                  <div className="col-start-1 row-start-2">
                    <button className="w-full aspect-square bg-white border border-gray-200 hover:bg-gray-50 shadow-sm hover:shadow-md rounded-lg flex flex-col items-center justify-center transition-all active:scale-95 group">
                      <span className="text-[10px] font-bold text-gray-800 group-hover:text-black">Turn L</span>
                      <span className="text-[8px] font-medium text-gray-500 group-hover:text-gray-700">Q</span>
                    </button>
                  </div>
                  <div className="col-start-2 row-start-2">
                    <button className="w-full aspect-square bg-white border border-gray-200 hover:bg-gray-50 shadow-sm hover:shadow-md rounded-lg flex flex-col items-center justify-center transition-all active:scale-95 group">
                      <span className="text-[10px] font-bold text-gray-800 group-hover:text-black">Left</span>
                      <span className="text-[8px] font-medium text-gray-500 group-hover:text-gray-700">A</span>
                    </button>
                  </div>
                  <div className="col-start-3 row-start-2">
                    <button className="w-full aspect-square bg-red-100 border border-red-200 hover:bg-red-200 shadow-sm hover:shadow-md rounded-lg flex flex-col items-center justify-center transition-all active:scale-95 group">
                      <span className="text-[10px] font-bold text-red-700 group-hover:text-red-800">STOP</span>
                      <span className="text-[8px] font-medium text-red-500 group-hover:text-red-700">Space</span>
                    </button>
                  </div>
                  <div className="col-start-4 row-start-2">
                    <button className="w-full aspect-square bg-white border border-gray-200 hover:bg-gray-50 shadow-sm hover:shadow-md rounded-lg flex flex-col items-center justify-center transition-all active:scale-95 group">
                      <span className="text-[10px] font-bold text-gray-800 group-hover:text-black">Right</span>
                      <span className="text-[8px] font-medium text-gray-500 group-hover:text-gray-700">D</span>
                    </button>
                  </div>
                  <div className="col-start-5 row-start-2">
                    <button className="w-full aspect-square bg-white border border-gray-200 hover:bg-gray-50 shadow-sm hover:shadow-md rounded-lg flex flex-col items-center justify-center transition-all active:scale-95 group">
                      <span className="text-[10px] font-bold text-gray-800 group-hover:text-black">Turn R</span>
                      <span className="text-[8px] font-medium text-gray-500 group-hover:text-gray-700">E</span>
                    </button>
                  </div>
                  {/* Row 3 */}
                  <div className="col-start-3 row-start-3">
                    <button className="w-full aspect-square bg-white border border-gray-200 hover:bg-gray-50 shadow-sm hover:shadow-md rounded-lg flex flex-col items-center justify-center transition-all active:scale-95 group">
                      <span className="text-[10px] font-bold text-gray-800 group-hover:text-black">Back</span>
                      <span className="text-[8px] font-medium text-gray-500 group-hover:text-gray-700">S / Down</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Sliders Right Side */}
              <div className="w-[45%] flex flex-col justify-center gap-3 pr-2">
                <div>
                  <div className="flex justify-between text-[9px] text-gray-700 mb-1 font-bold">
                    <span>Linear speed</span>
                    <span>0.00 m/s</span>
                  </div>
                  <div className="h-1.5 bg-gray-300/50 rounded-full overflow-hidden border border-gray-300/30">
                    <div className="h-full w-1/2 bg-gray-600 relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white border border-gray-400 rounded-full shadow-sm" />
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-[9px] text-gray-700 mb-1 font-bold">
                    <span>Yaw speed</span>
                    <span>0.00 rad/s</span>
                  </div>
                  <div className="h-1.5 bg-gray-300/50 rounded-full overflow-hidden border border-gray-300/30">
                    <div className="h-full w-[40%] bg-gray-600 relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white border border-gray-400 rounded-full shadow-sm" />
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] text-gray-700 mb-1 block font-bold">Speed level</span>
                  <div className="flex gap-1.5">
                    <button className="flex-1 py-1.5 bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 rounded text-[11px] font-bold transition-all active:scale-95 shadow-sm">slow</button>
                    <button className="flex-1 py-1.5 bg-white border border-green-400 text-green-700 shadow-sm rounded text-[11px] font-bold transition-all active:scale-95">normal</button>
                    <button className="flex-1 py-1.5 bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 rounded text-[11px] uppercase font-bold transition-all active:scale-95 shadow-sm">fast</button>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] text-gray-700 mb-1 block font-bold">Gait</span>
                  <div className="relative">
                    <select className="w-full bg-white hover:bg-gray-50 border border-gray-200 rounded text-[11px] font-bold p-1.5 pl-2 pr-6 outline-none text-gray-800 appearance-none cursor-pointer transition-colors shadow-sm">
                      <option>trot</option>
                    </select>
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg width="8" height="5" viewBox="0 0 8 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L4 4L7 1" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <p className="text-[8px] text-gray-500 font-medium text-center mt-1">Hold movement buttons or keyboard keys. Relaxing sends StopMove.</p>
              </div>
            </div>
          </div>

          {/* Basic Gestures */}
          <div className="w-[40%] bg-gradient-to-br from-[#E5E7EB] to-[#9CA3AF] rounded-2xl p-4 flex flex-col min-h-0 relative overflow-hidden shadow-sm card-hover">
            <h2 className="text-sm font-semibold text-gray-900 mb-3 relative z-10">Basic {robotData.name.includes('G1') ? 'G1' : 'Go2'} Gestures</h2>
            
            <div className="flex-1 grid grid-cols-3 gap-3 relative z-10 content-center">
              {[
                'Stand Up', 'Stand Down', 'Damping',
                'Remain', 'Recovery', 'Balance'
              ].map(action => (
                <button key={action} className="bg-white border border-gray-200 hover:bg-gray-50 shadow-sm hover:shadow-md rounded-lg flex items-center justify-center text-xs font-bold text-gray-800 transition-all active:scale-95 h-11 w-full">
                  {action}
                </button>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

export type { RobotData };
