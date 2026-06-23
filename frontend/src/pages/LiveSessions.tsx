import React, { useState, useEffect } from 'react';
import { 
  Video, Calendar, Clock, User, Award, Plus, 
  Tv, X, CheckCircle, Volume2 
} from 'lucide-react';
import { 
  loadLiveSessions, saveLiveSessions, loadClientProfile, 
  saveClientProfile, getActiveUserRole, LiveSession 
} from '../services/mockData';

export default function LiveSessions() {
  const [role, setRole] = useState('client');
  const [sessions, setSessions] = useState<LiveSession[]>([]);
  const [activeSession, setActiveSession] = useState<LiveSession | null>(null);
  
  // Trainer form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('fat_loss');
  const [timeStr, setTimeStr] = useState('Today, 08:00 PM');
  const [duration, setDuration] = useState(45);
  const [roomName, setRoomName] = useState('');

  useEffect(() => {
    setRole(getActiveUserRole());
    setSessions(loadLiveSessions());
  }, []);

  const handleJoinSession = (session: LiveSession) => {
    setActiveSession(session);
    
    // Log attendance for client
    if (role === 'client') {
      const client = loadClientProfile();
      client.xp += 100; // 100 XP for attending live session
      if (!client.badges.includes("Live Athlete")) {
        client.badges.push("Live Athlete");
      }

      // Check level up
      const xpNeeded = client.level * 500;
      if (client.xp >= xpNeeded) {
        client.xp -= xpNeeded;
        client.level += 1;
      }
      
      saveClientProfile(client);
    }
  };

  const handleScheduleSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newRoom = roomName || `TransformX_${title.replace(/\s+/g, '')}_${Date.now()}`;
    const newSession: LiveSession = {
      sessionId: `session_${Date.now()}`,
      title,
      trainerName: role === 'trainer' ? "Coach Vikram (You)" : "Admin (Scheduled)",
      category,
      startTime: timeStr,
      durationMinutes: duration,
      jitsiRoomName: newRoom,
      status: 'scheduled'
    };

    const updated = [...sessions, newSession];
    saveLiveSessions(updated);
    setSessions(updated);
    
    // Reset
    setTitle('');
    setRoomName('');
    alert(`Live Session "${title}" scheduled. Jitsi Room: ${newRoom}`);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 pt-24 pb-20">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Video className="w-6 h-6 text-brand-blue" /> Live Video Sessions
          </h2>
          <p className="text-xs text-brand-textGray">Connect directly with trainers via interactive Jitsi modules</p>
        </div>
      </div>

      {/* Jitsi Video Active Overlay Screen */}
      {activeSession && (
        <div className="glass p-6 rounded-2xl border-2 border-brand-blue relative space-y-4 glow-blue">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-brand-electric uppercase tracking-widest">Active Live broadcast</span>
              <h3 className="text-lg font-bold text-white mt-0.5">{activeSession.title}</h3>
            </div>
            <button 
              onClick={() => setActiveSession(null)}
              className="p-2 bg-brand-gray hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Embedded Jitsi Iframe */}
          <div className="aspect-video w-full bg-black rounded-xl overflow-hidden border border-slate-800 relative">
            <iframe 
              src={`https://meet.jit.si/${activeSession.jitsiRoomName}#userInfo.displayName="TransformX Member"`} 
              allow="camera; microphone; fullscreen; display-capture; autoplay"
              className="w-full h-full border-0"
              title="Jitsi Live Frame"
            ></iframe>
          </div>

          <div className="flex justify-between items-center text-xs text-brand-textGray bg-slate-900/60 p-4 rounded-xl border border-slate-850">
            <div className="flex items-center gap-2">
              <Clock className="w-4.5 h-4.5 text-brand-electric" />
              <span>Duration: {activeSession.durationMinutes} minutes class</span>
            </div>
            <div className="flex items-center gap-1.5 text-green-500 font-bold">
              <CheckCircle className="w-4.5 h-4.5" />
              <span>Attendance logged successfully! (+100 XP)</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Layout Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left Column: Scheduled Classes list */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-bold text-lg text-white mb-2">Class Schedule</h3>
          
          {sessions.length > 0 ? (
            sessions.map((session) => (
              <div 
                key={session.sessionId}
                className="glass p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-brand-blue/30 transition-all"
              >
                <div className="space-y-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-brand-electric uppercase">{session.category.replace('_', ' ')}</span>
                    {session.status === 'live' && (
                      <span className="text-[9px] bg-red-650/15 border border-red-500/30 text-red-500 px-2 py-0.5 rounded-full font-extrabold uppercase animate-pulse">
                        Live Now
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-white text-base">{session.title}</h4>
                  <p className="text-xs text-brand-textGray flex items-center gap-1.5 mt-1">
                    <User className="w-3.5 h-3.5" /> Led by {session.trainerName}
                  </p>
                </div>

                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="text-right text-xs">
                    <span className="block text-white font-semibold">{session.startTime}</span>
                    <span className="text-brand-textGray block mt-0.5">{session.durationMinutes} min</span>
                  </div>
                  
                  <button 
                    onClick={() => handleJoinSession(session)}
                    className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${
                      session.status === 'live'
                        ? 'bg-brand-blue hover:bg-blue-650 text-white shadow shadow-brand-blue/15'
                        : 'bg-brand-gray border border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {session.status === 'live' ? 'Join Stream' : 'Register Alert'}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="glass p-8 text-center text-xs text-slate-500 rounded-2xl">
              No live classes scheduled for today.
            </div>
          )}
        </div>

        {/* Right Column: Schedule Panel for Trainers */}
        <div className="space-y-6">
          {role === 'trainer' || role === 'admin' ? (
            <div className="glass p-6 rounded-2xl border border-slate-800">
              <h3 className="font-bold text-lg text-white mb-1">Schedule Live Class</h3>
              <p className="text-xs text-brand-textGray mb-5">Launch a Jitsi channel for coaching</p>

              <form onSubmit={handleScheduleSession} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Class Title</label>
                  <input 
                    type="text" 
                    placeholder="Fat Shred HIIT Workout" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Category</label>
                    <select 
                      value={category} 
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white"
                    >
                      <option value="fat_loss">Fat Loss</option>
                      <option value="strength">Strength</option>
                      <option value="yoga">Yoga</option>
                      <option value="mobility">Mobility</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Duration (Min)</label>
                    <input 
                      type="number" 
                      value={duration} 
                      onChange={(e) => setDuration(parseInt(e.target.value))}
                      className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Scheduled Start Time</label>
                  <input 
                    type="text" 
                    placeholder="Today, 08:30 PM" 
                    value={timeStr}
                    onChange={(e) => setTimeStr(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Custom Room Code (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="TransformX_RoomName" 
                    value={roomName}
                    onChange={(e) => setRoomName(e.target.value)}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white font-mono" 
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 bg-brand-blue hover:bg-blue-650 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow"
                >
                  <Plus className="w-4 h-4" /> Schedule Broadcast Channel
                </button>
              </form>
            </div>
          ) : (
            <div className="glass p-6 rounded-2xl border border-slate-800 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-full blur-2xl pointer-events-none"></div>
              <Volume2 className="w-8 h-8 text-brand-electric mx-auto mb-4" />
              <h3 className="font-bold text-base text-white">Daily live streams</h3>
              <p className="text-xs text-brand-textGray mt-2 leading-relaxed">
                Connect with professional fitness coaches during daily HIIT routines and postural yoga alignments. Attendance logs boost XP multiplier metrics.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
