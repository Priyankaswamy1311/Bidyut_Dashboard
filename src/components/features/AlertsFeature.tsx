import React, { useState } from 'react';
import type { RobotData } from '../dashboard/MonitoringDashboard';

interface AlertsFeatureProps {
  robotData: RobotData;
}

export default function AlertsFeature({ robotData }: AlertsFeatureProps) {
  const [activeFilter, setActiveFilter] = useState('All Alerts');
  const isG1 = robotData.name.includes('G1');
  const robotType = isG1 ? 'G1' : 'GO2';

  const filters = ['All Alerts', 'Critical', 'Warning', 'Info', 'Acknowledged'];

  const allAlerts = [
    {
      id: 1,
      type: 'critical',
      icon: '!',
      title: 'Joint Torque Limit Exceeded',
      desc: 'Right knee actuator torque spiked to 142 Nm — exceeds safe operating threshold of 120 Nm. Immediate intervention required.',
      time: 'Just now',
      target: robotData.name,
      meta: 'Joint ID: RK-03',
      acknowledged: false
    },
    {
      id: 2,
      type: 'critical',
      icon: '!',
      title: 'Thermal Runaway Detected',
      desc: 'Hip motor housing temperature reached 94°C — critical threshold 90°C. Thermal shutdown imminent.',
      time: '1 min ago',
      target: `${robotType} Unit 3`,
      meta: 'Temp: 94°C / Threshold: 90°C',
      acknowledged: false
    },
    {
      id: 3,
      type: 'warning',
      icon: 'i',
      title: `Battery Low — ${robotData.name}`,
      desc: 'Battery at 18% — return to charging dock recommended within 15 minutes to avoid shutdown.',
      time: '5 min ago',
      target: robotData.name,
      meta: 'Est. remaining: 14 min',
      acknowledged: false
    },
    {
      id: 4,
      type: 'warning',
      icon: 'i',
      title: 'IMU Drift Detected',
      desc: 'Orientation drift of 3.2 degrees detected in torso IMU — balance compensation active. Recalibration advised.',
      time: '8 min ago',
      target: robotData.name,
      meta: 'Drift: 3.2 deg / Threshold: 2.0 deg',
      acknowledged: false
    },
    {
      id: 5,
      type: 'warning',
      icon: 'i',
      title: 'Network Latency Spike',
      desc: 'Command latency jumped to 180ms — teleoperation responsiveness degraded. Check network stability.',
      time: '12 min ago',
      target: robotData.name,
      meta: 'Latency: 180ms / Baseline: 24ms',
      acknowledged: false
    },
    {
      id: 6,
      type: 'info',
      icon: 'i',
      title: 'Mission Completed',
      desc: 'Skill-Check routine completed successfully — all motor diagnostics passed.',
      time: '22 min ago',
      target: `${robotType} Unit 3`,
      meta: 'Duration: 8m 32s',
      acknowledged: true
    },
    {
      id: 7,
      type: 'info',
      icon: 'i',
      title: 'Robot Connected',
      desc: `${robotData.name} came online after scheduled maintenance window.`,
      time: '35 min ago',
      target: robotData.name,
      meta: 'Uptime: 0m 12s',
      acknowledged: true
    },
    {
      id: 8,
      type: 'success',
      icon: 'i',
      title: 'Firmware Update Successful',
      desc: `${robotData.name} updated to firmware v3.2.1 — algorithm improved by 12%.`,
      time: '1 hr ago',
      target: robotData.name,
      meta: 'v3.1.8 to v3.2.1',
      acknowledged: true
    },
    {
      id: 9,
      type: 'info',
      icon: 'i',
      title: 'Scheduled Maintenance Window',
      desc: `Routine sensor calibration scheduled for 02:00 UTC — all ${robotType} units will enter standby mode.`,
      time: '2 hr ago',
      target: `All ${robotType} Units`,
      meta: 'Scheduled: 02:00 UTC',
      acknowledged: true
    }
  ];

  const filteredAlerts = allAlerts.filter(alert => {
    if (activeFilter === 'All Alerts') return !alert.acknowledged;
    if (activeFilter === 'Acknowledged') return alert.acknowledged;
    return alert.type.toLowerCase() === activeFilter.toLowerCase() && !alert.acknowledged;
  });

  const acknowledgedAlerts = allAlerts.filter(a => a.acknowledged);
  const showAcknowledgedSection = activeFilter === 'All Alerts' && acknowledgedAlerts.length > 0;

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'critical': return 'border-l-[12px] border-l-gray-900 border-t border-b border-r border-gray-200 bg-white';
      case 'warning': return 'border-l-[12px] border-l-gray-400 border-t border-b border-r border-gray-200 bg-white';
      case 'info': return 'border-l-[12px] border-l-gray-300 border-t border-b border-r border-gray-200 bg-white';
      case 'success': return 'border-l-[12px] border-l-gray-400 border-t border-b border-r border-gray-200 bg-white';
      default: return 'border-l-[12px] border-l-gray-300 border-t border-b border-r border-gray-200 bg-white';
    }
  };

  const getBadgeStyles = (type: string) => {
    switch (type) {
      case 'critical': return 'bg-gray-200 text-gray-900 border-gray-300';
      case 'warning': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'info': return 'bg-gray-100 text-gray-600 border-gray-200';
      case 'success': return 'bg-gray-100 text-gray-600 border-gray-200';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="w-full h-full bg-white flex flex-col p-6 overflow-y-auto text-gray-900">
      <div className="max-w-5xl mx-auto w-full flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">Alert Center</h1>
            <p className="text-[13px] text-gray-500">{robotType} Fleet Monitoring</p>
          </div>
          <div className="flex gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-lg shadow-sm">
              <span className="text-[13px] font-medium text-gray-800">Critical</span>
              <span className="text-base font-bold text-gray-900">2</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-lg shadow-sm">
              <span className="text-[13px] font-medium text-gray-800">Warning</span>
              <span className="text-base font-bold text-gray-900">3</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-lg shadow-sm">
              <span className="text-[13px] font-medium text-gray-800">Info</span>
              <span className="text-base font-bold text-gray-900">4</span>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 shrink-0">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg border text-[13px] font-medium transition-colors shadow-sm ${
                activeFilter === filter 
                  ? 'bg-gray-900 text-white border-gray-900' 
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Alert List Container */}
        <div className="bg-gray-200/80 rounded-xl p-5 shadow-sm min-h-0 flex-1">
          <div className="flex flex-col gap-3">
            {filteredAlerts.map(alert => (
              <div key={alert.id} className={`flex items-start gap-4 p-4 rounded-xl shadow-sm transition-transform hover:translate-x-1 ${getTypeStyles(alert.type)}`}>
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xl shrink-0 font-bold text-gray-700">
                  {alert.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1 gap-2">
                    <div className="font-semibold text-[14px] text-gray-900 leading-tight">
                      {alert.title}
                    </div>
                    <div className={`px-2 py-0.5 rounded-full text-[11px] font-bold border capitalize shrink-0 ${getBadgeStyles(alert.type)}`}>
                      {alert.type}
                    </div>
                  </div>
                  <div className="text-[13px] text-gray-700 mb-2 leading-relaxed">
                    {alert.desc}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 font-medium">
                    <span>{alert.time}</span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                    <span className="px-2 py-0.5 rounded border border-gray-200 bg-gray-50 text-gray-700">{alert.target}</span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                    <span>{alert.meta}</span>
                  </div>
                </div>
                <button className="px-3 py-1.5 rounded-md border border-gray-300 bg-white text-gray-900 text-[12px] font-medium hover:bg-gray-50 transition-colors shrink-0 shadow-sm">
                  Acknowledge{alert.acknowledged ? 'd' : ''}
                </button>
              </div>
            ))}

            {showAcknowledgedSection && (
              <>
                <div className="text-center py-4 text-xs font-semibold tracking-widest text-gray-500">
                  — ACKNOWLEDGED —
                </div>
                {acknowledgedAlerts.map(alert => (
                  <div key={alert.id} className={`flex items-start gap-4 p-4 rounded-xl shadow-sm opacity-60 ${getTypeStyles(alert.type)}`}>
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xl shrink-0 font-bold text-gray-500">
                      {alert.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1 gap-2">
                        <div className="font-semibold text-[14px] text-gray-700 leading-tight">
                          {alert.title}
                        </div>
                        <div className={`px-2 py-0.5 rounded-full text-[11px] font-bold border capitalize shrink-0 ${getBadgeStyles(alert.type)}`}>
                          {alert.type}
                        </div>
                      </div>
                      <div className="text-[13px] text-gray-500 mb-2 leading-relaxed">
                        {alert.desc}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 font-medium">
                        <span>{alert.time}</span>
                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                        <span className="px-2 py-0.5 rounded border border-gray-200 bg-white/50 text-gray-600">{alert.target}</span>
                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                        <span>{alert.meta}</span>
                      </div>
                    </div>
                    <button className="px-3 py-1.5 rounded-md border border-gray-200 bg-gray-100 text-gray-400 text-[12px] font-medium cursor-not-allowed shrink-0">
                      Acknowledged
                    </button>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
