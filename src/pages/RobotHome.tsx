import { Link, useNavigate } from 'react-router';
import { ArrowRight, Bot, Dog, LogOut } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function RobotHome() {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F0F0F0] flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-6 w-full">
        <img
          src="/bidyut-logo.png"
          alt="Bidyut"
          className="h-14 w-auto object-contain -ml-4 md:-ml-6 scale-[2.5] md:scale-[3] origin-left"
        />
        <button
          onClick={handleSignOut}
          className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-gray-200 transition-colors text-gray-600 text-sm font-medium"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-500 mb-4 tracking-tight">
            Robot Monitoring
          </h1>
          <p className="text-lg text-gray-500 font-medium max-w-md mx-auto tracking-wide">
            Select a robot to view its real-time monitoring dashboard
          </p>
        </div>

        {/* Robot Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
          {/* G1 Card */}
          <Link
            to="/g1"
            className="group bg-white rounded-3xl p-8 card-hover flex flex-col items-center text-center"
          >
            <div className="h-52 w-full mb-6 flex items-center justify-center relative">
              <img
                src="/g1-unitree.png"
                alt="Unitree G1"
                className="max-h-full max-w-[80%] object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-center mb-2">
              <h2 className="text-2xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600">G1 - Unitree</h2>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              Humanoid Robot · 12 Plugins · CMI 94
            </p>
            <div className="flex items-center gap-2 text-gray-800 font-medium text-sm group-hover:gap-3 transition-all">
              <span>View Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* GO2 Card */}
          <Link
            to="/go2"
            className="group bg-white rounded-3xl p-8 card-hover flex flex-col items-center text-center"
          >
            <div className="h-52 w-full mb-6 flex items-center justify-center relative">
              <img
                src="/go2.jpeg"
                alt="Unitree GO2"
                className="max-h-full max-w-[90%] object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-center mb-2">
              <h2 className="text-2xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600">GO2 - Unitree</h2>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              Quadruped Robot · 8 Plugins · CMI 91
            </p>
            <div className="flex items-center gap-2 text-gray-800 font-medium text-sm group-hover:gap-3 transition-all">
              <span>View Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6">
        <p className="text-xs text-gray-400">Powered by Bidyut</p>
      </footer>
    </div>
  );
}
