import React, { useState, useEffect, useRef } from 'react';
import type { RobotData } from '../dashboard/MonitoringDashboard';

interface TeleoperationFeatureProps {
  robotData: RobotData;
  userRole: 'admin' | 'operator';
}

const VirtualJoystick = ({ onMove, onStop, label }: { onMove: (x: number, y: number) => void, onStop: () => void, label: string }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    handlePointerMove(e);
  };

  const handlePointerMove = (e: React.PointerEvent | PointerEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    let dx = e.clientX - centerX;
    let dy = e.clientY - centerY;
    
    const distance = Math.sqrt(dx * dx + dy * dy);
    const maxRadius = 30;
    if (distance > maxRadius) {
      dx = (dx / distance) * maxRadius;
      dy = (dy / distance) * maxRadius;
    }
    
    setPosition({ x: dx, y: dy });
    onMove(dx / maxRadius, -dy / maxRadius);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
    setPosition({ x: 0, y: 0 });
    onStop();
  };

  useEffect(() => {
    const handleUp = () => handlePointerUp();
    const handleMove = (e: PointerEvent) => handlePointerMove(e);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointermove', handleMove);
    return () => {
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointermove', handleMove);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-2">
      <div 
        ref={containerRef}
        onPointerDown={handlePointerDown}
        className="w-[100px] h-[100px] rounded-full bg-slate-300 border-2 border-slate-400 relative flex items-center justify-center shadow-[inset_0_2px_10px_rgba(0,0,0,0.1)] touch-none cursor-crosshair"
      >
        <div 
          className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-50 to-slate-200 border border-slate-300 shadow-md absolute pointer-events-none"
          style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
        ></div>
      </div>
      <div className="text-[11px] text-gray-600 font-semibold uppercase">{label}</div>
    </div>
  );
};

export default function TeleoperationFeature({ robotData, userRole }: TeleoperationFeatureProps) {
  const isG1 = robotData.name.includes('G1');
  const [activeTab, setActiveTab] = useState('Thermal');
  const [showAllActions, setShowAllActions] = useState(false);

  // WebSocket logic for Zenoh Bridge
  const wsRef = useRef<WebSocket | null>(null);
  const [wsConnected, setWsConnected] = useState(false);

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8765');
    
    ws.onopen = () => {
      console.log('Connected to Zenoh Bridge');
      setWsConnected(true);
    };
    
    ws.onclose = () => {
      console.log('Disconnected from Zenoh Bridge');
      setWsConnected(false);
    };

    wsRef.current = ws;

    return () => {
      ws.close();
    };
  }, []);

  // Send commands to teleop_pub.py over WebSocket
  const sendCommand = (linear_x: number, angular_z: number, action: string = "") => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ linear_x, linear_y: 0.0, angular_z, action }));
    }
  };

  const stopRobot = () => sendCommand(0.0, 0.0);
  const handleAction = (action: string) => sendCommand(0.0, 0.0, action);

  const g1Actions = [
    'release arm', 'shake hand', 'high five', 'hug', 
    'high wave', 'clap', 'face wave', 'left kiss', 
    'heart', 'right heart', 'hands up', 'x-ray', 
    'right hand up', 'reject', 'right kiss', 'two-hand kiss'
  ];
  const go2Actions = ['Forward', 'Backward', 'Left', 'Right', 'Sit', 'Stand', 'Run', 'Patrol'];
  const actions = isG1 ? g1Actions : go2Actions;

  const [liveBattery, setLiveBattery] = useState(isG1 ? 78 : 91);
  const [webrtcConnected, setWebrtcConnected] = useState(false);

  useEffect(() => {
    // Reset base battery when robot switches
    setLiveBattery(isG1 ? 78 : 91);
    
    if (isG1) {
      setWebrtcConnected(false); // G1 uses Zenoh for telemetry
      
      if (wsRef.current) {
        // Set up the listener on the existing Zenoh WebSocket for G1
        wsRef.current.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.type === 'telemetry' && data.battery !== undefined) {
              setLiveBattery(data.battery);
            }
          } catch (e) {
            console.error("Failed to parse telemetry:", e);
          }
        };
      }
    } else {
      // Go2 uses WebRTC for telemetry
      setWebrtcConnected(true); 
      
      // Setup WebRTC connection specifically for Go2 telemetry
      // This is a standard integration for the Go2 WebRTC endpoint
      const setupGo2WebRTC = async () => {
        try {
          // Replace with actual Go2 IP address and Unitree WebRTC flow
          const peerConnection = new RTCPeerConnection();
          const dataChannel = peerConnection.createDataChannel("data", { ordered: true, maxRetransmits: 0 });
          
          dataChannel.onmessage = (event) => {
            try {
              const data = JSON.parse(event.data);
              // Parse the Go2 BMS state from WebRTC datachannel
              if (data && data.bms && data.bms.soc !== undefined) {
                setLiveBattery(data.bms.soc);
              }
            } catch (e) {
              console.error("Go2 WebRTC parse error:", e);
            }
          };

          // Usually followed by creating offer, setting local desc, and sending to Go2 signaling server
          // const offer = await peerConnection.createOffer();
          // await peerConnection.setLocalDescription(offer);
          // fetch('http://<GO2_IP>:8081/offer', ...)
          
        } catch (error) {
          console.error("Failed to initialize Go2 WebRTC telemetry:", error);
        }
      };

      setupGo2WebRTC();

      // Ensure Zenoh teleoperation commands are still processed for Go2
      // by keeping the wsRef sendCommand logic active (which it is globally)
      // but ignoring Zenoh telemetry for Go2, since WebRTC handles it.
      if (wsRef.current) {
         wsRef.current.onmessage = null; 
      }
    }
  }, [isG1, wsConnected]);

  const robotId = isG1 ? 'G1-Humanoid-01' : 'GO2-Dog-01';
  const modeName = isG1 ? 'G1 Mode' : 'GO2 Mode';

  const tabs = ['Front', 'Rear', 'Depth', 'Thermal', 'LiDAR'];

  return (
    <div className="w-full h-full bg-white flex flex-col p-5 overflow-hidden text-gray-900">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-[22px] font-semibold text-black mb-1.5">
          Teleoperation — {robotId}
        </h1>
        <div className="text-[13px] text-gray-500">
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-x-4 flex-1 min-h-0 mb-4 grid-rows-[minmax(0,1fr)_auto]">
        {/* Left Side (Camera Video Box) */}
        <div className="bg-[#0d1b2a] rounded-xl overflow-hidden relative border border-[#2a3a4a] flex flex-col col-start-1 row-start-1">
          <div className="flex justify-between items-center p-3 px-4 absolute top-0 left-0 right-0 z-10">
            <div className="bg-black/60 px-2.5 py-1 rounded-md text-xs font-semibold text-white flex items-center">
              <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-1.5 animate-pulse"></span>
              REC
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="bg-red-500 text-white px-2.5 py-0.5 rounded text-[11px] font-bold">LIVE</span>
            </div>
          </div>
          
          <div className="flex-1 flex items-center justify-center relative min-h-[200px]">
            <div className="relative w-[280px] h-[280px]">
              <div className="absolute w-[260px] h-[260px] border-2 border-dashed border-white/30 rounded-full top-[10px] left-[10px]"></div>
              <div className="absolute w-[140px] h-[140px] border border-white/50 top-[70px] left-[70px]"></div>
              <div className="absolute w-3 h-3 bg-white rounded-full top-[134px] left-[134px] shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
              <div className="absolute w-[260px] h-[1px] bg-white/30 top-[140px] left-[10px]"></div>
              <div className="absolute w-[1px] h-[260px] bg-white/30 top-[10px] left-[140px]"></div>
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 p-4 text-center text-sm text-white font-medium tracking-wide">
            {activeTab.toUpperCase()} CAMERA <span className="mx-2 text-gray-500">•</span> 1080p <span className="mx-2 text-gray-500">•</span> 28fps
          </div>
        </div>

        {/* Camera Tabs (Below the video box) */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1 shrink-0 col-start-1 row-start-2">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md border text-[13px] transition-colors whitespace-nowrap
                ${activeTab === tab 
                  ? 'bg-gray-900 text-white border-gray-900' 
                  : 'bg-white text-gray-900 border-gray-200 hover:bg-slate-50'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Right Panel (Aligns exactly with the video box) */}
        <div className="flex flex-col gap-4 pr-2 overflow-y-auto col-start-1 lg:col-start-2 row-start-3 lg:row-start-1 mt-4 lg:mt-0">
          {/* Motion Controls */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 text-gray-900 shadow-sm shrink-0">
              <div className="flex items-center gap-2.5 mb-4 text-sm font-medium">
                <span>🎮</span>
                <span>Motion Controls</span>
                <div className="flex items-center gap-1.5 ml-2">
                  <span className={`w-2 h-2 rounded-full ${wsConnected ? 'bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]'}`}></span>
                  <span className={`text-[11px] font-bold tracking-wider ${wsConnected ? 'text-green-600' : 'text-red-500'}`}>
                    {wsConnected ? 'Connected' : 'Disconnected'}
                  </span>
                </div>
                <span className="bg-gray-900 text-white px-2.5 py-0.5 rounded text-xs ml-auto">{modeName}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="text-center">
                  <div className="grid grid-cols-[60px_60px_60px] grid-rows-[50px_50px_50px] gap-1 justify-center mt-3">
                    <button 
                      onPointerDown={() => sendCommand(0.5, 0.0)}
                      onPointerUp={stopRobot}
                      onPointerLeave={stopRobot}
                      className="col-start-2 row-start-1 bg-white border border-gray-200 rounded-lg text-lg hover:bg-slate-50 transition-colors flex items-center justify-center">↑</button>
                    <button 
                      onPointerDown={() => sendCommand(0.0, 0.5)}
                      onPointerUp={stopRobot}
                      onPointerLeave={stopRobot}
                      className="col-start-1 row-start-2 bg-white border border-gray-200 rounded-lg text-lg hover:bg-slate-50 transition-colors flex items-center justify-center">←</button>
                    <button 
                      onClick={stopRobot}
                      className="col-start-2 row-start-2 bg-gray-200 border border-gray-300 rounded-lg text-xl hover:bg-gray-300 transition-colors flex items-center justify-center">□</button>
                    <button 
                      onPointerDown={() => sendCommand(0.0, -0.5)}
                      onPointerUp={stopRobot}
                      onPointerLeave={stopRobot}
                      className="col-start-3 row-start-2 bg-white border border-gray-200 rounded-lg text-lg hover:bg-slate-50 transition-colors flex items-center justify-center">→</button>
                    <button 
                      onPointerDown={() => sendCommand(-0.5, 0.0)}
                      onPointerUp={stopRobot}
                      onPointerLeave={stopRobot}
                      className="col-start-2 row-start-3 bg-white border border-gray-200 rounded-lg text-lg hover:bg-slate-50 transition-colors flex items-center justify-center">↓</button>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-600 mb-3">Quick Actions</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(showAllActions ? actions : actions.slice(0, 8)).map(action => (
                      <button 
                        key={action} 
                        onClick={() => handleAction(action)}
                        className="px-1.5 py-1.5 rounded-md border border-gray-200 bg-white text-[11px] font-medium capitalize hover:bg-slate-50 hover:border-gray-300 transition-colors shadow-sm flex items-center justify-center text-center leading-tight min-h-[44px]"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                  {actions.length > 8 && (
                    <button 
                      onClick={() => setShowAllActions(!showAllActions)}
                      className="inline-flex items-center justify-center px-6 mt-2 py-1.5 rounded-full border border-gray-200 bg-gray-50/50 text-[10px] font-bold text-gray-500 uppercase tracking-wider hover:bg-gray-100 transition-colors shadow-sm"
                    >
                      {showAllActions ? 'Show Less' : 'More Actions'}
                    </button>
                  )}
                </div>
              </div>
            </div>

          {/* Virtual Joysticks */}
          <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-4 border border-gray-200 text-gray-900 shadow-sm flex-1 flex flex-col min-h-[190px]">
            <div className="flex items-center gap-2 text-[13px] font-medium mb-1">
              <span>🕹️</span>
              <span>Virtual Joysticks</span>
            </div>
            <div className="flex justify-around items-center flex-1">
              <VirtualJoystick 
                label="L-Stick (Move)"
                onMove={(x, y) => sendCommand(y * 0.5, 0.0)} // Y-axis moves forward/back
                onStop={stopRobot}
              />
              <VirtualJoystick 
                label="R-Stick (Turn)"
                onMove={(x, y) => sendCommand(0.0, -x * 0.5)} // X-axis turns left/right
                onStop={stopRobot}
              />
            </div>
          </div>

          {/* Command Log - Only visible to admins */}
          {userRole !== 'operator' && (
            <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-4 border border-gray-200 text-gray-900 shadow-sm shrink-0 flex flex-col">
              <div className="flex items-center gap-2 text-[13px] font-medium mb-3">
                <span>✓</span>
                <span>Command Acknowledgement Log</span>
              </div>
              <div className="flex items-center gap-2.5 py-2 border-t border-black/5">
                <span className="bg-gray-900 text-white px-2 py-0.5 rounded text-[11px] font-semibold">Exec</span>
                <span className="text-[13px]">Session started</span>
                <span className="text-xs text-gray-600">{robotId}</span>
                <span className="ml-auto text-xs text-gray-600 font-mono">12:59:21</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Safety Interlocks */}
      <div className="bg-gradient-to-br from-gray-200 to-gray-400 rounded-xl p-5 border border-gray-200 text-gray-900 shadow-sm shrink-0">
        <div className="flex items-center gap-2.5 text-sm font-medium mb-4">
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="text-xs text-gray-500 mb-2">Battery Level</div>
            <div className="text-[22px] font-semibold mb-2">{liveBattery}%</div>
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded text-[11px] font-semibold inline-block ${webrtcConnected ? 'bg-blue-600 text-white' : 'bg-gray-900 text-white'}`}>
                {webrtcConnected ? 'WebRTC LIVE' : 'PASS'}
              </span>
              {webrtcConnected && (
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
              )}
            </div>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
            <div className="text-xs text-gray-500 mb-2">Network Quality</div>
            <div className="text-[22px] font-semibold mb-2">Good</div>
            <span className="bg-gray-900 text-white px-2.5 py-0.5 rounded text-[11px] font-semibold inline-block">PASS</span>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
            <div className="text-xs text-gray-500 mb-2">Motor Health</div>
            <div className="text-[22px] font-semibold mb-2">Normal</div>
            <span className="bg-gray-900 text-white px-2.5 py-0.5 rounded text-[11px] font-semibold inline-block">PASS</span>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
            <div className="text-xs text-gray-500 mb-2">Localization</div>
            <div className="text-[22px] font-semibold mb-2">Active</div>
            <span className="bg-gray-900 text-white px-2.5 py-0.5 rounded text-[11px] font-semibold inline-block">PASS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
