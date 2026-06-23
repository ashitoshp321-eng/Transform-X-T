import React, { useState } from 'react';
import { Zap, ShieldCheck, Mail, Lock, User, RefreshCw } from 'lucide-react';
import { setActiveUserRole, saveClientProfile, loadClientProfile } from '../services/mockData';

interface AuthPageProps {
  onNavigate: (page: string) => void;
  onLoginSuccess: (role: string) => void;
}

export default function AuthPage({ onNavigate, onLoginSuccess }: AuthPageProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('client@transformx.com');
  const [password, setPassword] = useState('password123');
  const [displayName, setDisplayName] = useState('Anuj Kashyap');
  const [role, setRole] = useState<'client' | 'trainer' | 'mentor' | 'admin'>('client');
  const [loading, setLoading] = useState(false);

  // Auto-adjust default mock emails for easier testing when roles change
  const handleRoleChange = (selectedRole: 'client' | 'trainer' | 'mentor' | 'admin') => {
    setRole(selectedRole);
    if (selectedRole === 'client') {
      setEmail('client@transformx.com');
      setDisplayName('Anuj Kashyap');
    } else if (selectedRole === 'trainer') {
      setEmail('trainer.vikram@transformx.com');
      setDisplayName('Coach Vikram');
    } else if (selectedRole === 'mentor') {
      setEmail('mentor.sandeep@transformx.com');
      setDisplayName('Mentor Sandeep');
    } else {
      setEmail('admin@transformx.com');
      setDisplayName('System Admin');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate short network delay
    setTimeout(() => {
      setLoading(false);
      
      // Store in simulated DB
      setActiveUserRole(role);
      
      // If registering as a new client, seed local profile
      if (role === 'client') {
        const profile = loadClientProfile();
        profile.displayName = displayName;
        profile.email = email;
        saveClientProfile(profile);
      }
      
      onLoginSuccess(role);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col justify-center items-center px-6 relative py-12">
      {/* Background radial highlight */}
      <div className="absolute w-96 h-96 rounded-full bg-brand-blue/10 blur-[100px] pointer-events-none"></div>

      {/* Floating Header */}
      <div 
        onClick={() => onNavigate('landing')} 
        className="flex items-center gap-2 mb-8 cursor-pointer select-none"
      >
        <div className="bg-brand-blue p-2 rounded-lg shadow-lg shadow-brand-blue/20">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <span className="font-extrabold text-xl tracking-wider text-white">TRANSFORM X</span>
      </div>

      <div className="w-full max-w-md glass p-8 rounded-2xl border border-slate-800 shadow-2xl">
        <h2 className="text-2xl font-bold text-center text-white mb-2">
          {isRegister ? "Join Transform X" : "Welcome Back"}
        </h2>
        <p className="text-xs text-brand-textGray text-center mb-8">
          {isRegister ? "Start your 30-day trial in 60 seconds" : "Enter credentials to access dashboard"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Role selector widget */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2">Login Role Access</label>
            <div className="grid grid-cols-4 gap-1.5 p-1 bg-brand-gray rounded-xl border border-slate-850 text-[10px] font-bold text-center">
              {(['client', 'trainer', 'mentor', 'admin'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRoleChange(r)}
                  className={`py-2 rounded-lg transition-all capitalize ${
                    role === r 
                      ? 'bg-brand-blue text-white shadow' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Display Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                <input 
                  type="text" 
                  value={displayName} 
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="John Doe" 
                  required 
                  className="w-full pl-9 p-3 rounded-xl glass-input text-sm" 
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com" 
                required 
                className="w-full pl-9 p-3 rounded-xl glass-input text-sm font-mono" 
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-semibold text-slate-400">Password</label>
              {!isRegister && (
                <a href="#" className="text-[10px] text-brand-electric hover:underline font-semibold">Forgot?</a>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                required 
                className="w-full pl-9 p-3 rounded-xl glass-input text-sm font-mono" 
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-brand-blue hover:bg-blue-600 disabled:opacity-50 text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-blue/20 flex items-center justify-center gap-2 transition-all mt-6"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              isRegister ? "Register & Begin Trial" : "Sign In to Ecosystem"
            )}
          </button>
        </form>

        <div className="flex justify-center items-center gap-2 mt-8 text-xs">
          <span className="text-slate-400">
            {isRegister ? "Already have an account?" : "Don't have an account?"}
          </span>
          <button 
            onClick={() => setIsRegister(!isRegister)} 
            className="text-brand-electric font-semibold hover:underline"
          >
            {isRegister ? "Sign In" : "Sign Up Free"}
          </button>
        </div>
      </div>
    </div>
  );
}
