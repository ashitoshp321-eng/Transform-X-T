import React, { useState, useEffect } from 'react';
import { 
  Shield, Users, IndianRupee, TrendingUp, BarChart2, Check, 
  Trash, UserMinus, Plus, PlusCircle, Calendar, Edit3 
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  loadClientProfile, saveClientProfile, loadChallenges, 
  saveChallenges, loadLiveSessions, saveLiveSessions, GlobalChallenge, LiveSession 
} from '../services/mockData';

export default function AdminDashboard() {
  const [activeClients, setActiveClients] = useState<any[]>([]);
  const [challenges, setChallenges] = useState<GlobalChallenge[]>([]);
  const [sessions, setSessions] = useState<LiveSession[]>([]);

  // New challenge form state
  const [chalTitle, setChalTitle] = useState('');
  const [chalDesc, setChalDesc] = useState('');
  const [chalReward, setChalReward] = useState(250);
  const [chalDays, setChalDays] = useState(7);

  // Revenue analytics chart data
  const revenueHistory = [
    { month: "Jan", revenue: 120000, activeUsers: 340 },
    { month: "Feb", revenue: 190000, activeUsers: 490 },
    { month: "Mar", revenue: 260000, activeUsers: 620 },
    { month: "Apr", revenue: 380000, activeUsers: 790 },
    { month: "May", revenue: 482500, activeUsers: 942 }
  ];

  useEffect(() => {
    // Seed client roster inside admin lists
    const primaryClient = loadClientProfile();
    setActiveClients([
      { uid: primaryClient.uid, name: primaryClient.displayName, email: primaryClient.email, tier: primaryClient.subscriptionTier, level: primaryClient.level },
      { uid: "c_u2", name: "Rahul Deshmukh", email: "rahul.desh@gmail.com", tier: "elite", level: 7 },
      { uid: "c_u3", name: "Meera Nair", email: "meera.nair@hotmail.com", tier: "pro", level: 9 },
      { uid: "c_u4", name: "Abhishek Sharma", email: "abhi.sharma@yahoo.com", tier: "free", level: 3 }
    ]);

    setChallenges(loadChallenges());
    setSessions(loadLiveSessions());
  }, []);

  const handleUpdateUserTier = (uid: string, newTier: 'free' | 'pro' | 'elite' | 'transformation') => {
    // If updating main seed client, write to localStorage to persist
    const primary = loadClientProfile();
    if (uid === primary.uid) {
      primary.subscriptionTier = newTier;
      saveClientProfile(primary);
    }

    const updated = activeClients.map(c => 
      c.uid === uid ? { ...c, tier: newTier } : c
    );
    setActiveClients(updated);
    alert(`User plan tier updated to ${newTier.toUpperCase()}.`);
  };

  const handleTerminateChallenge = (id: string) => {
    const updated = challenges.filter(c => c.challengeId !== id);
    saveChallenges(updated);
    setChallenges(updated);
  };

  const handleCreateChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chalTitle) return;

    const newChal: GlobalChallenge = {
      challengeId: `chal_${Date.now()}`,
      title: chalTitle,
      description: chalDesc,
      xpReward: chalReward,
      participantCount: 0,
      daysRemaining: chalDays,
      isJoined: false
    };

    const updated = [...challenges, newChal];
    saveChallenges(updated);
    setChallenges(updated);

    // Reset
    setChalTitle('');
    setChalDesc('');
    alert(`Challenge "${chalTitle}" posted to community dashboard!`);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass p-3 rounded-lg border border-slate-700 text-xs">
          <p className="font-semibold text-slate-350">{payload[0].payload.month}</p>
          <p className="text-brand-electric font-bold">Revenue: ₹{payload[0].value.toLocaleString()}</p>
          <p className="text-brand-blue font-bold">Active Members: {payload[0].payload.activeUsers}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 pt-24 pb-20">
      
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <Shield className="w-6 h-6 text-brand-blue" /> Admin Console
        </h2>
        <p className="text-xs text-brand-textGray">Monitor SaaS recurring revenue, conversion analytics, and challenges</p>
      </div>

      {/* KPI Stats block */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Cohort", val: "942 users", pct: "+12.4% MoM", icon: <Users className="w-5 h-5 text-brand-electric" /> },
          { label: "Monthly Revenue", val: "₹4,82,500", pct: "84% Subscription MRR", icon: <IndianRupee className="w-5 h-5 text-brand-blue" /> },
          { label: "Conversion Rate", val: "84.2%", pct: "30-day Free Trial conversions", icon: <TrendingUp className="w-5 h-5 text-brand-electric" /> },
          { label: "Retention Rate", val: "96.8%", pct: "Churn coefficient 3.2%", icon: <Shield className="w-5 h-5 text-brand-blue" /> }
        ].map((item, idx) => (
          <div key={idx} className="glass p-5 rounded-xl border border-slate-800 flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase block">{item.label}</span>
              <span className="text-xl font-extrabold text-white block mt-1.5">{item.val}</span>
              <span className="text-[10px] text-green-500 font-bold block mt-0.5">{item.pct}</span>
            </div>
            <div className="bg-brand-blue/15 p-3 rounded-lg border border-brand-blue/20">
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Main Content layout */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Revenue Chart & User Management */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Revenue growth Bar chart */}
          <div className="glass p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-brand-blue" /> MRR growth History
            </h3>
            <p className="text-xs text-brand-textGray mb-6">Historical index of captured subscription orders</p>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueHistory} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                  <XAxis dataKey="month" stroke="#475569" fontSize={10} tickLine={false} />
                  <YAxis stroke="#475569" fontSize={10} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="revenue" fill="#0052FF" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* User management panel */}
          <div className="glass p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-lg text-white mb-2">Platform Users Cohort</h3>
            <p className="text-xs text-brand-textGray mb-5">Admin tools to assign subscription tier structures</p>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                    <th className="pb-3">Client Name</th>
                    <th className="pb-3">Email</th>
                    <th className="pb-3">Rank Level</th>
                    <th className="pb-3">Plan Tier</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-950">
                  {activeClients.map((client) => (
                    <tr key={client.uid} className="hover:bg-slate-900/10">
                      <td className="py-4 font-bold text-white">{client.name}</td>
                      <td className="py-4 text-slate-400 font-mono">{client.email}</td>
                      <td className="py-4 text-brand-electric font-bold">Level {client.level}</td>
                      <td className="py-4 capitalize font-semibold text-slate-300">{client.tier}</td>
                      <td className="py-4 text-right">
                        <select 
                          value={client.tier}
                          onChange={(e) => handleUpdateUserTier(client.uid, e.target.value as any)}
                          className="p-1.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-bold text-slate-300"
                        >
                          <option value="free">Free</option>
                          <option value="pro">Pro</option>
                          <option value="elite">Elite</option>
                          <option value="transformation">Transformation</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Column: Challenges Poster Form */}
        <div className="space-y-6">
          
          <div className="glass p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-lg text-white mb-1">Post New Challenge</h3>
            <p className="text-xs text-brand-textGray mb-5">Push a gamified task to global user feeds</p>

            <form onSubmit={handleCreateChallenge} className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Challenge Title</label>
                <input 
                  type="text" 
                  placeholder="30-Day Lean Bulk" 
                  value={chalTitle}
                  onChange={(e) => setChalTitle(e.target.value)}
                  required
                  className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Task Rules</label>
                <textarea 
                  placeholder="Drink 3L of water daily and complete active lifting sets."
                  value={chalDesc}
                  onChange={(e) => setChalDesc(e.target.value)}
                  required
                  className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white h-16 resize-none" 
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">XP Reward</label>
                  <input 
                    type="number" 
                    value={chalReward}
                    onChange={(e) => setChalReward(parseInt(e.target.value) || 0)}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Days Span</label>
                  <input 
                    type="number" 
                    value={chalDays}
                    onChange={(e) => setChalDays(parseInt(e.target.value) || 0)}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-brand-blue hover:bg-blue-650 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow"
              >
                <PlusCircle className="w-4 h-4" /> Deploy Challenge
              </button>
            </form>
          </div>

          {/* Active Challenges management lists */}
          <div className="glass p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="font-bold text-xs text-slate-400 uppercase tracking-widest">Active Challenges Monitor</h3>
            
            <div className="space-y-3">
              {challenges.map((ch) => (
                <div key={ch.challengeId} className="flex justify-between items-center p-3 bg-slate-900/40 border border-slate-850 rounded-xl text-xs">
                  <div className="min-w-0">
                    <span className="font-bold text-white block truncate">{ch.title}</span>
                    <span className="text-[9px] text-slate-500">{ch.participantCount} active players</span>
                  </div>
                  
                  <button 
                    onClick={() => handleTerminateChallenge(ch.challengeId)}
                    className="p-1.5 bg-red-650/15 border border-red-500/25 hover:bg-red-650 text-red-500 hover:text-white rounded transition-all shrink-0"
                    title="Terminate Challenge"
                  >
                    <Trash className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
