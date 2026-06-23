import React, { useState, useEffect } from 'react';
import { 
  Zap, LayoutDashboard, Dumbbell, Apple, Video, Users, 
  MessageSquare, CreditCard, Shield, LogOut, Menu, X, HelpCircle, 
  SwitchCamera, Sparkles, Award
} from 'lucide-react';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import ClientDashboard from './pages/ClientDashboard';
import WorkoutSystem from './pages/WorkoutSystem';
import NutritionSystem from './pages/NutritionSystem';
import LiveSessions from './pages/LiveSessions';
import Mentorship from './pages/Mentorship';
import Community from './pages/Community';
import InternalChat from './pages/InternalChat';
import SubscriptionSystem from './pages/SubscriptionSystem';
import AdminDashboard from './pages/AdminDashboard';
import { getActiveUserRole, setActiveUserRole } from './services/mockData';

export default function App() {
  const [page, setPage] = useState<string>('landing');
  const [userRole, setUserRole] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Check if user session active on boot
    const storedRole = localStorage.getItem("tx_active_user_role");
    const storedPage = localStorage.getItem("tx_active_page");
    if (storedRole) {
      setUserRole(storedRole);
      setPage(storedPage || 'dashboard');
    }
  }, []);

  const handleLoginSuccess = (role: string) => {
    setUserRole(role);
    localStorage.setItem("tx_active_user_role", role);
    
    // Redirect based on role
    let targetPage = 'dashboard';
    if (role === 'admin') targetPage = 'admin';
    if (role === 'trainer') targetPage = 'workouts';
    if (role === 'mentor') targetPage = 'mentorship';
    
    setPage(targetPage);
    localStorage.setItem("tx_active_page", targetPage);
  };

  const handleLogout = () => {
    setUserRole(null);
    localStorage.removeItem("tx_active_user_role");
    localStorage.removeItem("tx_active_page");
    setPage('landing');
  };

  const navigateTo = (target: string) => {
    setPage(target);
    localStorage.setItem("tx_active_page", target);
    setMobileMenuOpen(false);
  };

  // Swapping role during demo inspection
  const handleSwapDemoRole = (newRole: string) => {
    setUserRole(newRole);
    setActiveUserRole(newRole);
    
    let targetPage = 'dashboard';
    if (newRole === 'admin') targetPage = 'admin';
    if (newRole === 'trainer') targetPage = 'workouts';
    if (newRole === 'mentor') targetPage = 'mentorship';
    
    navigateTo(targetPage);
    alert(`Demo role swapped to: ${newRole.toUpperCase()}. Viewports synchronized.`);
  };

  // Render view controller
  const renderPageContent = () => {
    switch(page) {
      case 'landing':
        return <LandingPage onNavigate={navigateTo} />;
      case 'auth':
        return <AuthPage onNavigate={navigateTo} onLoginSuccess={handleLoginSuccess} />;
      case 'dashboard':
        return <ClientDashboard />;
      case 'workouts':
        return <WorkoutSystem />;
      case 'nutrition':
        return <NutritionSystem />;
      case 'live':
        return <LiveSessions />;
      case 'mentorship':
        return <Mentorship />;
      case 'community':
        return <Community />;
      case 'chat':
        return <InternalChat />;
      case 'billing':
        return <SubscriptionSystem />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <LandingPage onNavigate={navigateTo} />;
    }
  };

  // Define sidebar navigation tabs depending on user privileges
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, visible: userRole === 'client' },
    { id: 'workouts', label: 'Workouts', icon: <Dumbbell className="w-4 h-4" />, visible: userRole === 'client' || userRole === 'trainer' },
    { id: 'nutrition', label: 'Nutrition', icon: <Apple className="w-4 h-4" />, visible: userRole === 'client' },
    { id: 'live', label: 'Live Classes', icon: <Video className="w-4 h-4" />, visible: userRole === 'client' || userRole === 'trainer' },
    { id: 'mentorship', label: 'Mentorship', icon: <Users className="w-4 h-4" />, visible: userRole === 'client' || userRole === 'mentor' },
    { id: 'community', label: 'Community Feed', icon: <Award className="w-4 h-4" />, visible: !!userRole },
    { id: 'chat', label: 'Accountability Chat', icon: <MessageSquare className="w-4 h-4" />, visible: !!userRole },
    { id: 'billing', label: 'Billing Portal', icon: <CreditCard className="w-4 h-4" />, visible: userRole === 'client' },
    { id: 'admin', label: 'Admin Panel', icon: <Shield className="w-4 h-4" />, visible: userRole === 'admin' }
  ].filter(item => item.visible);

  // If in landing or auth screen, render directly without wrapper layout
  if (page === 'landing' || page === 'auth') {
    return renderPageContent();
  }

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      {/* Platform Header */}
      <header className="fixed top-0 left-0 w-full z-40 glass border-b border-brand-border h-16">
        <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center">
          
          <div className="flex items-center gap-6">
            {/* Logo */}
            <div 
              onClick={() => navigateTo('dashboard')} 
              className="flex items-center gap-2 cursor-pointer select-none"
            >
              <div className="bg-brand-blue p-1.5 rounded-lg glow-blue">
                <Zap className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-extrabold text-lg tracking-wider text-white">TRANSFORM X</span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-slate-900/40 p-1 rounded-xl border border-slate-900 text-xs font-semibold">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all ${
                    page === item.id 
                      ? 'bg-brand-blue text-white shadow' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            
            {/* Swapping Role trigger (ONLY for demo inspection ease) */}
            <div className="hidden md:flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-[10px] font-bold">
              <SwitchCamera className="w-3.5 h-3.5 text-brand-electric" />
              <span className="text-slate-400">Demo Role:</span>
              <select 
                value={userRole || 'client'} 
                onChange={(e) => handleSwapDemoRole(e.target.value)}
                className="bg-transparent border-0 text-brand-electric hover:underline outline-none capitalize cursor-pointer font-bold"
              >
                <option value="client">Client</option>
                <option value="trainer">Trainer</option>
                <option value="mentor">Mentor</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button 
              onClick={handleLogout} 
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-brand-gray border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-xl text-xs font-bold transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>

            {/* Mobile menu trigger */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-450 hover:text-white transition-all"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed top-16 left-0 w-full bg-brand-dark/95 border-b border-brand-border z-30 flex flex-col p-6 space-y-4 lg:hidden backdrop-blur">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`flex items-center gap-2 p-3 rounded-xl text-sm font-semibold transition-all ${
                page === item.id 
                  ? 'bg-brand-blue text-white' 
                  : 'text-slate-400 hover:text-white bg-brand-gray/20'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
          <button 
            onClick={handleLogout} 
            className="flex items-center gap-2 p-3 bg-brand-gray/50 border border-slate-800 hover:border-slate-750 text-slate-400 hover:text-white rounded-xl text-sm font-bold transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>
        </div>
      )}

      {/* Core Page Content wrapper */}
      <main className="flex-1 bg-gradient-to-b from-[#0A0A0E] via-brand-dark to-brand-darker">
        {renderPageContent()}
      </main>
    </div>
  );
}
