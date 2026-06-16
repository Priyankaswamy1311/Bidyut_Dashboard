import { useState, useRef, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff, Github, Check, User } from 'lucide-react';

const GoogleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);
import { Link, useNavigate } from 'react-router';
import { supabase } from '../lib/supabase';

export default function SignUpPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [role, setRole] = useState<'admin' | 'operator'>('operator');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const navigate = useNavigate();

  const handleOAuthSignIn = async (provider: 'google' | 'github') => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: window.location.origin,
        }
      });
      if (error) {
        alert(error.message);
      }
    } catch (err: any) {
      alert(err.message || `An error occurred during ${provider} sign in`);
    }
  };

  const hasUppercase = /[A-Z]/.test(password);
  const hasSpecialChar = /[^A-Za-z0-9]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasMinLength = password.length >= 8;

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
    if (!hasUppercase || !hasSpecialChar || !hasNumber || !hasMinLength) {
      return; // Requirements not met
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    setIsLoading(true);
    setErrorMessage('');
    
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            role: role
          }
        }
      });

      if (error) {
        if (error.message.toLowerCase().includes('already registered')) {
          setErrorMessage('This email has been already registered.');
        } else {
          setErrorMessage(error.message);
        }
      } else if (data?.user?.identities && data.user.identities.length === 0) {
        setErrorMessage('This email has been already registered.');
      } else {
        alert("Sign up successful! Please check your inbox to confirm your mail.");
        navigate("/");
      }
    } catch (err: any) {
      if (err.message?.toLowerCase().includes('already registered')) {
        setErrorMessage('This email has been already registered.');
      } else {
        setErrorMessage(err.message || "An error occurred during sign up");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f0f0ee] flex items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-[1200px] bg-[#f0f0ee] rounded-3xl overflow-hidden flex flex-col lg:flex-row min-h-[700px]">
        
        {/* Left Side - Sign Up Form */}
        <div className="flex-1 flex flex-col justify-center px-8 py-12 lg:px-16 lg:py-16 max-w-[540px] mx-auto w-full">
          {/* Logo */}
          <div className="mb-10">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="Bidyut Logo" className="w-12 h-12 object-contain rounded-md" />
              <span className="text-[32px] font-semibold text-[#1a1a1a] tracking-tight">Bidyut</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Fields */}
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-xs font-medium text-[#1a1a1a] mb-1.5">First Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="John"
                    className="w-full h-11 pl-10 pr-4 bg-white rounded-lg border border-[#e5e5e5] text-sm text-[#1a1a1a] placeholder:text-[#aaa] focus:outline-none focus:border-[#1a1a1a] focus:ring-1 focus:ring-[#1a1a1a] transition-all"
                    required
                  />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-xs font-medium text-[#1a1a1a] mb-1.5">Last Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Doe"
                    className="w-full h-11 pl-10 pr-4 bg-white rounded-lg border border-[#e5e5e5] text-sm text-[#1a1a1a] placeholder:text-[#aaa] focus:outline-none focus:border-[#1a1a1a] focus:ring-1 focus:ring-[#1a1a1a] transition-all"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Role Selection */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`flex-1 h-11 flex items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-all ${
                  role === 'admin'
                    ? 'border-[#1a1a1a] bg-[#1a1a1a] text-white'
                    : 'border-[#e5e5e5] bg-white text-[#666] hover:border-[#ccc]'
                }`}
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => setRole('operator')}
                className={`flex-1 h-11 flex items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-all ${
                  role === 'operator'
                    ? 'border-[#1a1a1a] bg-[#1a1a1a] text-white'
                    : 'border-[#e5e5e5] bg-white text-[#666] hover:border-[#ccc]'
                }`}
              >
                Operator
              </button>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-xs font-medium text-[#1a1a1a] mb-1.5">Gmail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrorMessage(''); }}
                  placeholder="Johndoe@gmail.com"
                  className={`w-full h-11 pl-10 pr-4 bg-white rounded-lg border ${errorMessage ? 'border-red-500' : 'border-[#e5e5e5]'} text-sm text-[#1a1a1a] placeholder:text-[#aaa] focus:outline-none focus:border-[#1a1a1a] focus:ring-1 focus:ring-[#1a1a1a] transition-all`}
                  required
                />
              </div>
              {errorMessage && (
                <p className="text-red-500 text-xs mt-1.5 font-medium">{errorMessage}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-medium text-[#1a1a1a] mb-1.5">Create Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setIsPasswordFocused(true)}
                  onBlur={() => setIsPasswordFocused(false)}
                  placeholder="Create your password"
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

              {/* Password Requirements Box */}
              {(isPasswordFocused || (password.length > 0 && (!hasUppercase || !hasSpecialChar || !hasNumber || !hasMinLength))) && (
                <div className="mt-2 p-3 bg-[#e8f5e9] rounded-lg border border-[#c8e6c9] text-xs transition-all shadow-sm">
                  <p className="font-medium text-green-800 mb-2">Password Requirements:</p>
                  <ul className="space-y-1.5">
                    <li className={`flex items-center gap-2 ${hasUppercase ? 'text-green-700 font-medium' : 'text-green-600/70'}`}>
                      <Check className={`w-3.5 h-3.5 ${hasUppercase ? 'opacity-100' : 'opacity-40'}`} strokeWidth={3} /> One block letter (uppercase)
                    </li>
                    <li className={`flex items-center gap-2 ${hasSpecialChar ? 'text-green-700 font-medium' : 'text-green-600/70'}`}>
                      <Check className={`w-3.5 h-3.5 ${hasSpecialChar ? 'opacity-100' : 'opacity-40'}`} strokeWidth={3} /> One special character
                    </li>
                    <li className={`flex items-center gap-2 ${hasNumber ? 'text-green-700 font-medium' : 'text-green-600/70'}`}>
                      <Check className={`w-3.5 h-3.5 ${hasNumber ? 'opacity-100' : 'opacity-40'}`} strokeWidth={3} /> One number
                    </li>
                    <li className={`flex items-center gap-2 ${hasMinLength ? 'text-green-700 font-medium' : 'text-green-600/70'}`}>
                      <Check className={`w-3.5 h-3.5 ${hasMinLength ? 'opacity-100' : 'opacity-40'}`} strokeWidth={3} /> Minimum 8 characters
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-xs font-medium text-[#1a1a1a] mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full h-11 pl-10 pr-10 bg-white rounded-lg border border-[#e5e5e5] text-sm text-[#1a1a1a] placeholder:text-[#aaa] focus:outline-none focus:border-[#1a1a1a] focus:ring-1 focus:ring-[#1a1a1a] transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999] hover:text-[#666] transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || !hasUppercase || !hasSpecialChar || !hasNumber || !hasMinLength}
              className="w-full h-11 bg-[#1a1a1a] text-white rounded-lg text-sm font-medium hover:bg-[#333] active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  Signing up...
                </span>
              ) : (
                'Sign up'
              )}
            </button>

            {/* Links */}
            <div className="text-center space-y-2 pt-1">
              <p className="text-sm text-[#666]">
                Already have an account?{' '}
                <Link to="/" className="text-[#1a1a1a] font-medium hover:underline">Sign in</Link>
              </p>
            </div>
          </form>

          {/* Social Login */}
          <div className="mt-6 flex items-center justify-center gap-6">
            <button type="button" onClick={() => handleOAuthSignIn('google')} className="w-11 h-11 rounded-full bg-white border border-[#e5e5e5] flex items-center justify-center hover:border-[#ccc] hover:shadow-sm transition-all">
              <GoogleIcon className="w-5 h-5" />
            </button>
            <button type="button" onClick={() => handleOAuthSignIn('github')} className="w-11 h-11 rounded-full bg-white border border-[#e5e5e5] flex items-center justify-center hover:border-[#ccc] hover:shadow-sm transition-all">
              <Github className="w-5 h-5 text-[#1a1a1a]" />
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
              <source src="/videos/bidyut_robot.webm" type="video/webm" />
            </video>
            
            {/* Subtle overlay for depth */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_60px_rgba(0,0,0,0.04)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
