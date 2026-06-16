import React, { useState, useEffect } from 'react';
import { LayoutDashboard, BrainCircuit, Compass, ArrowLeft, LogOut, ShoppingBag, Target, Gamepad2, Bell, Shield, Search, Home as HomeIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import Home from './Home';
import MonitoringDashboard from './MonitoringDashboard';
import AIFeatures from './AIFeatures';
import AppStore from './AppStore';
import MissionCenter from './MissionCenter';
import Teleoperation from './Teleoperation';
import Alerts from './Alerts';
import Admin from './Admin';
import Inspection from './Inspection';
import type { RobotData } from './MonitoringDashboard';
import { supabase } from '../../lib/supabase';
import AdminNavigation from './AdminNavigation';
import OperatorNavigation from './OperatorNavigation';

interface DashboardLayoutProps {
  robotData: RobotData;
}

export default function DashboardLayout({ robotData }: DashboardLayoutProps) {
  const [activeTab, setActiveTab] = useState<'home' | 'monitoring' | 'ai' | 'navigation' | 'appstore' | 'mission' | 'teleoperation' | 'alerts' | 'admin' | 'inspection'>('home');
  const [userRole, setUserRole] = useState<'admin' | 'operator'>('operator');
  const [userEmail, setUserEmail] = useState<string>('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        if (session.user.user_metadata?.role) {
          setUserRole(session.user.user_metadata.role);
        }
        if (session.user.email) {
          setUserEmail(session.user.email);
        }
      }
    };
    fetchUserData();
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data === 'open_inspection') {
        setActiveTab('inspection');
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <div className="flex h-screen w-full bg-[#F0F0F0] overflow-hidden font-sans">
      
      {/* Sidebar */}
      <div className="w-[80px] md:w-[240px] h-full bg-gray-300 border-r border-gray-400 flex flex-col transition-all duration-300 z-50 shrink-0 shadow-sm">
        <div className="h-16 flex items-center justify-center md:justify-start md:px-6 border-b border-gray-400">
          <Link to="/home" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="flex items-center justify-center">
              <HomeIcon className="w-6 h-6 text-[#1a1a1a]" fill="currentColor" strokeWidth={0} />
            </div>
            <span className="hidden md:block font-bold text-[16px] tracking-tight text-[#1a1a1a]">Back to Home</span>
          </Link>
        </div>
        
        <div className="flex-1 py-6 flex flex-col gap-2 px-3">
          <button 
            onClick={() => setActiveTab('home')}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
              activeTab === 'home' 
                ? 'bg-[#252525] text-white shadow-sm' 
                : 'text-black hover:bg-[#252525] hover:text-white'
            }`}
          >
            <HomeIcon className="w-5 h-5 shrink-0" />
            <span className="hidden md:block font-medium text-sm">Home</span>
          </button>

          <button 
            onClick={() => setActiveTab('teleoperation')}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
              activeTab === 'teleoperation' 
                ? 'bg-[#252525] text-white shadow-sm' 
                : 'text-black hover:bg-[#252525] hover:text-white'
            }`}
          >
            <Gamepad2 className="w-5 h-5 shrink-0" />
            <span className="hidden md:block font-medium text-sm">Teleoperation</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('navigation')}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
              activeTab === 'navigation' 
                ? 'bg-[#252525] text-white shadow-sm' 
                : 'text-black hover:bg-[#252525] hover:text-white'
            }`}
          >
            <Compass className="w-5 h-5 shrink-0" />
            <span className="hidden md:block font-medium text-sm">Navigation</span>
          </button>

          <button 
            onClick={() => setActiveTab('monitoring')}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
              activeTab === 'monitoring' 
                ? 'bg-[#252525] text-white shadow-sm' 
                : 'text-black hover:bg-[#252525] hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-5 h-5 shrink-0" />
            <span className="hidden md:block font-medium text-sm">Monitoring</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('ai')}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
              activeTab === 'ai' 
                ? 'bg-[#252525] text-white shadow-sm' 
                : 'text-black hover:bg-[#252525] hover:text-white'
            }`}
          >
            <BrainCircuit className="w-5 h-5 shrink-0" />
            <span className="hidden md:block font-medium text-sm">AI Features</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('appstore')}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
              activeTab === 'appstore' 
                ? 'bg-[#252525] text-white shadow-sm' 
                : 'text-black hover:bg-[#252525] hover:text-white'
            }`}
          >
            <ShoppingBag className="w-5 h-5 shrink-0" />
            <span className="hidden md:block font-medium text-sm">App Store</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('mission')}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
              activeTab === 'mission' 
                ? 'bg-[#252525] text-white shadow-sm' 
                : 'text-black hover:bg-[#252525] hover:text-white'
            }`}
          >
            <Target className="w-5 h-5 shrink-0" />
            <span className="hidden md:block font-medium text-sm">Mission Center</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('alerts')}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
              activeTab === 'alerts' 
                ? 'bg-[#252525] text-white shadow-sm' 
                : 'text-black hover:bg-[#252525] hover:text-white'
            }`}
          >
            <Bell className="w-5 h-5 shrink-0" />
            <span className="hidden md:block font-medium text-sm">Alerts</span>
          </button>
          
          {userRole === 'admin' && (
            <button 
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                activeTab === 'admin' 
                  ? 'bg-[#252525] text-white shadow-sm' 
                  : 'text-black hover:bg-[#252525] hover:text-white'
              }`}
            >
              <Shield className="w-5 h-5 shrink-0" />
              <span className="hidden md:block font-medium text-sm">Admin</span>
            </button>
          )}
        </div>

        <div className="p-4 border-t border-gray-400 flex flex-col md:flex-row items-center justify-center md:justify-between gap-3">
          <div className="flex items-center justify-center md:justify-start gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-gray-600 uppercase">{userRole.charAt(0)}</span>
            </div>
            <div className="hidden md:block overflow-hidden">
              <p className="text-xs font-semibold text-gray-900 truncate capitalize">
                {userRole} • {robotData.name.split(' ')[0]}
              </p>
              <p className="text-[10px] text-gray-500 truncate">{userEmail}</p>
            </div>
          </div>
          <button onClick={handleSignOut} className="p-2 rounded-xl hover:bg-gray-400 transition-colors shrink-0" title="Sign out">
            <LogOut className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 h-full min-w-0 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between h-16 shrink-0 px-8 bg-[#F0F0F0] z-40">
          <div className="flex items-center gap-2 -ml-8 md:-ml-10">
            <img
              src="/bidyut-logo.png"
              alt="Bidyut"
              className="h-12 w-auto object-contain scale-[2.5] md:scale-[2.8] origin-left"
            />
          </div>
          <div className="flex items-center gap-3">
          </div>
        </header>

        {/* Content Wrapper */}
        <div className="flex-1 min-h-0 relative overflow-hidden">
          {activeTab === 'home' && <Home robotData={robotData} />}
          {activeTab === 'monitoring' && <MonitoringDashboard robotData={robotData} />}
          {activeTab === 'ai' && <AIFeatures />}
          {activeTab === 'navigation' && (
            userRole === 'admin' ? <AdminNavigation /> : <OperatorNavigation />
          )}
          {activeTab === 'appstore' && <AppStore robotData={robotData} />}
          {activeTab === 'teleoperation' && <Teleoperation robotData={robotData} userRole={userRole} />}
          {activeTab === 'inspection' && <Inspection robotData={robotData} />}
          {activeTab === 'mission' && <MissionCenter robotData={robotData} />}
          {activeTab === 'alerts' && <Alerts robotData={robotData} />}
          {activeTab === 'admin' && <Admin />}
        </div>
      </div>

    </div>
  );
}
