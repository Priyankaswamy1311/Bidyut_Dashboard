import { useState, useRef, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff, Chrome, Github, Facebook, Check } from 'lucide-react';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Ensure video plays smoothly
    const video = videoRef.current;
    if (video) {
      video.playbackRate = 1.0;
      const playVideo = () => {
        video.play().catch(() => {
          // Autoplay prevented, show poster/fallback
        });
      };
      playVideo();
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate authentication
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen w-full bg-[#f0f0ee] flex items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-[1200px] bg-[#f0f0ee] rounded-3xl overflow-hidden flex flex-col lg:flex-row min-h-[700px]">
        
        {/* Left Side - Sign In Form */}
        <div className="flex-1 flex flex-col justify-center px-8 py-12 lg:px-16 lg:py-16 max-w-[540px] mx-auto w-full">
          {/* Logo */}
          <div className="mb-14">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="Bidyut Logo" className="w-12 h-12 object-contain rounded-md" />
              <span className="text-[32px] font-semibold text-[#1a1a1a] tracking-tight">Bidyut</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-medium text-[#1a1a1a] mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Johndoe@gmail.com"
                  className="w-full h-11 pl-10 pr-4 bg-white rounded-lg border border-[#e5e5e5] text-sm text-[#1a1a1a] placeholder:text-[#aaa] focus:outline-none focus:border-[#1a1a1a] focus:ring-1 focus:ring-[#1a1a1a] transition-all"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-medium text-[#1a1a1a] mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-11 pl-10 pr-10 bg-white rounded-lg border border-[#e5e5e5] text-sm text-[#1a1a1a] placeholder:text-[#aaa] focus:outline-none focus:border-[#1a1a1a] focus:ring-1 focus:ring-[#1a1a1a] transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999] hover:text-[#666] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setRememberMe(!rememberMe)}
                className="flex items-center gap-2 group"
              >
                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                  rememberMe 
                    ? 'bg-[#1a1a1a] border-[#1a1a1a]' 
                    : 'bg-white border-[#ccc] group-hover:border-[#999]'
                }`}>
                  {rememberMe && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                </div>
                <span className="text-sm text-[#666]">Remember me</span>
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-[#1a1a1a] text-white rounded-lg text-sm font-medium hover:bg-[#333] active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  Signing in...
                </span>
              ) : (
                'Sign in'
              )}
            </button>

            {/* Links */}
            <div className="text-center space-y-2 pt-1">
              <p className="text-sm text-[#666]">
                Don't have an account?{' '}
                <a href="#" className="text-[#1a1a1a] font-medium hover:underline">Sign up</a>
              </p>
              <a href="#" className="block text-sm text-[#666] hover:text-[#1a1a1a] transition-colors">
                Forgot Password
              </a>
            </div>
          </form>

          {/* Social Login */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button className="w-11 h-11 rounded-full bg-white border border-[#e5e5e5] flex items-center justify-center hover:border-[#ccc] hover:shadow-sm transition-all">
              <Chrome className="w-5 h-5 text-[#ea4335]" />
            </button>
            <button className="w-11 h-11 rounded-full bg-white border border-[#e5e5e5] flex items-center justify-center hover:border-[#ccc] hover:shadow-sm transition-all">
              <Github className="w-5 h-5 text-[#1a1a1a]" />
            </button>
            <button className="w-11 h-11 rounded-full bg-white border border-[#e5e5e5] flex items-center justify-center hover:border-[#ccc] hover:shadow-sm transition-all">
              <Facebook className="w-5 h-5 text-[#1877f2]" />
            </button>
          </div>
        </div>

        {/* Right Side - Video */}
        <div className="hidden lg:flex flex-1 items-center justify-center p-6 relative">
          <div className="relative w-full h-full max-h-[720px] rounded-2xl overflow-hidden bg-[#e8e8e6] shadow-[0_8px_40px_rgba(0,0,0,0.08)]">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center' }}
            >
              <source src="/videos/bidyut_robot.mp4" type="video/mp4" />
            </video>
            
            {/* Subtle overlay for depth */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_60px_rgba(0,0,0,0.04)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
