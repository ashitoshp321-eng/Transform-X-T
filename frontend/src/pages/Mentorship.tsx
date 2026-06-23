import React, { useState, useEffect } from 'react';
import { 
  Users, Calendar, FileText, Upload, CheckCircle2, MessageCircle, 
  ChevronRight, Plus, Download, AlertCircle, RefreshCw 
} from 'lucide-react';
import { 
  loadClientProfile, saveClientProfile, getActiveUserRole, ClientProfile 
} from '../services/mockData';

interface WeeklyReview {
  reviewId: string;
  date: string;
  weightChange: string;
  workoutCompliance: string;
  dietCompliance: string;
  mentorNotes: string;
}

export default function Mentorship() {
  const [role, setRole] = useState('client');
  const [clientProfile, setClientProfile] = useState<ClientProfile | null>(null);
  
  // Interactive client states
  const [progressPhotos, setProgressPhotos] = useState<string[]>([]);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingAgenda, setBookingAgenda] = useState('Weekly review calibration');
  const [upcomingCalls, setUpcomingCalls] = useState<{date: string, time: string, agenda: string}[]>([]);
  
  // Weekly reports list
  const [reviews, setReviews] = useState<WeeklyReview[]>([]);

  // Mentor role states (if role === 'mentor')
  const [mentorNotesInput, setMentorNotesInput] = useState('');
  const [clientWeightChange, setClientWeightChange] = useState('-1.2 kg');
  const [clientWorkoutCompliance, setClientWorkoutCompliance] = useState('90%');
  const [clientDietCompliance, setClientDietCompliance] = useState('85%');

  useEffect(() => {
    const activeRole = getActiveUserRole();
    setRole(activeRole);
    
    const profile = loadClientProfile();
    setClientProfile(profile);

    // Initial mock reviews
    setReviews([
      {
        reviewId: "rev_1",
        date: "Jun 08, 2026",
        weightChange: "-0.9 kg",
        workoutCompliance: "85%",
        dietCompliance: "90%",
        mentorNotes: "Excellent focus. Watch the sodium levels in evening curries, but overall compliance rate is elite."
      },
      {
        reviewId: "rev_2",
        date: "Jun 01, 2026",
        weightChange: "-1.1 kg",
        workoutCompliance: "100%",
        dietCompliance: "80%",
        mentorNotes: "Pushed hard on your training volume. Let's make sure snacks stay clean during late-night hours."
      }
    ]);

    // Initial mock calls
    setUpcomingCalls([
      { date: 'Jun 18, 2026', time: '04:30 PM', agenda: 'Mid-Month accountability goal review' }
    ]);

    // Seed mock progress photos
    setProgressPhotos([
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=300&auto=format&fit=crop&q=80"
    ]);
  }, []);

  if (!clientProfile) return <div className="p-8 text-center text-slate-400">Loading Mentorship Portal...</div>;

  const handleBookCall = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !bookingTime) {
      alert("Please select a date and time slot.");
      return;
    }

    setUpcomingCalls([
      ...upcomingCalls,
      { date: bookingDate, time: bookingTime, agenda: bookingAgenda }
    ]);
    
    setBookingDate('');
    setBookingTime('');
    alert(`Accountability call scheduled successfully for ${bookingDate} at ${bookingTime}.`);
  };

  const handleSimulatePhotoUpload = () => {
    // Standard mock photos
    const mockUrls = [
      "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=300&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300&auto=format&fit=crop&q=80"
    ];
    const newPhoto = mockUrls[Math.floor(Math.random() * mockUrls.length)];
    setProgressPhotos([newPhoto, ...progressPhotos]);
    
    // Reward XP for uploading checkin photo
    const updated = { ...clientProfile };
    updated.xp += 50;
    saveClientProfile(updated);
    setClientProfile(updated);
    
    alert("Progress photo logged into Coach Database! +50 XP gained.");
  };

  // Compile PDF via backend API trigger if running, or direct link mock
  const handleDownloadPdfReport = async (review: WeeklyReview) => {
    try {
      const response = await fetch("http://localhost:8000/reports/weekly-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: clientProfile.displayName,
          weightChange: review.weightChange,
          workoutCompletionRate: review.workoutCompliance,
          dietComplianceRate: review.dietCompliance,
          attendanceRate: "100%",
          mentorNotes: review.mentorNotes
        })
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `TransformX_Weekly_${clientProfile.displayName.replace(' ', '_')}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
      } else {
        throw new Error("Local server not active");
      }
    } catch (err) {
      // Fallback manual trigger (investor preview download fallback)
      alert(`[Simulation Fallback] Report Sheet Generated:\nClient: ${clientProfile.displayName}\nDate: ${review.date}\nWeight Delta: ${review.weightChange}\nWorkout rate: ${review.workoutCompliance}\nDiet rate: ${review.dietCompliance}\nNotes: ${review.mentorNotes}`);
    }
  };

  const handleMentorSubmitNotes = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mentorNotesInput) return;

    const newReview: WeeklyReview = {
      reviewId: `rev_${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      weightChange: clientWeightChange,
      workoutCompliance: clientWorkoutCompliance,
      dietCompliance: clientDietCompliance,
      mentorNotes: mentorNotesInput
    };

    setReviews([newReview, ...reviews]);
    setMentorNotesInput('');
    alert("Weekly sheet processed. Client notified via panel.");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 pt-24 pb-20">
      
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <Users className="w-6 h-6 text-brand-blue" /> Mentorship & Reviews
        </h2>
        <p className="text-xs text-brand-textGray">Book calls, track weekly sheets, and sync check-ins</p>
      </div>

      {clientProfile.subscriptionTier !== 'transformation' && role === 'client' && (
        <div className="bg-brand-blue/10 border border-brand-blue/30 rounded-xl p-4 flex items-center gap-3 text-xs text-slate-300">
          <AlertCircle className="w-5 h-5 text-brand-electric shrink-0" />
          <div>
            <span className="font-bold text-white block">Mentorship requires the Transformation Plan</span>
            Upgrade your plan to unlock accountability coaching calls, WhatsApp support, and weekly PDF reviews.
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left Columns: Weekly reports & progress check-ins */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Weekly reports history */}
          <div className="glass p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-electric" /> Weekly Accountability Reports
            </h3>
            <p className="text-xs text-brand-textGray mb-5">Mentor-compiled weekly reviews detailing metrics delta</p>

            <div className="space-y-4">
              {reviews.map((rev) => (
                <div key={rev.reviewId} className="bg-brand-gray/40 border border-slate-850 p-5 rounded-xl space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs text-slate-500 font-bold block">Review Week</span>
                      <span className="text-sm font-bold text-white">{rev.date}</span>
                    </div>
                    
                    <button 
                      onClick={() => handleDownloadPdfReport(rev)}
                      className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-850 hover:border-slate-700 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 text-brand-electric"
                    >
                      <Download className="w-4 h-4" /> Download PDF
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-3 bg-slate-950 p-3 rounded-lg text-center font-mono">
                    <div>
                      <span className="text-[9px] text-slate-500 font-bold uppercase block">Weight Delta</span>
                      <span className="text-xs font-extrabold text-white">{rev.weightChange}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 font-bold uppercase block">Workouts Logged</span>
                      <span className="text-xs font-extrabold text-white">{rev.workoutCompliance}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 font-bold uppercase block">Diet Compliance</span>
                      <span className="text-xs font-extrabold text-white">{rev.dietCompliance}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-brand-blue font-bold uppercase tracking-wider block mb-1">Mentor Feedback Notes</span>
                    <p className="text-xs text-slate-350 italic leading-relaxed">"{rev.mentorNotes}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Photos Check-In log */}
          <div className="glass p-6 rounded-2xl border border-slate-800">
            <div className="flex justify-between items-center mb-5">
              <div>
                <h3 className="font-bold text-lg text-white">Check-In Progress Photos</h3>
                <p className="text-xs text-brand-textGray">Chronological visual logs monitored by your mentor</p>
              </div>
              
              <button 
                onClick={handleSimulatePhotoUpload}
                className="px-4 py-2 bg-brand-blue hover:bg-blue-650 rounded-lg text-xs font-bold transition-all flex items-center gap-1"
              >
                <Upload className="w-4 h-4" /> Upload Log (+50 XP)
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {progressPhotos.map((url, idx) => (
                <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-slate-850 bg-slate-900 group">
                  <img src={url} alt={`Progress Week ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-brand-dark/80 backdrop-blur text-[8px] font-bold uppercase text-brand-electric">
                    Log Week {progressPhotos.length - idx}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Calls Scheduler & Mentor Admin form */}
        <div className="space-y-6">
          
          {/* Upcoming Scheduler */}
          <div className="glass p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-1.5">
              <Calendar className="w-5 h-5 text-brand-blue" /> Schedule Review Call
            </h3>
            
            {role === 'client' && clientProfile.subscriptionTier !== 'transformation' ? (
              <p className="text-xs text-slate-500 text-center py-6 leading-relaxed">
                Consultation scheduling is restricted to Transformation Plan subscribers.
              </p>
            ) : (
              <form onSubmit={handleBookCall} className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Select Date</label>
                  <input 
                    type="date" 
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                  />
                </div>
                
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Time Slot</label>
                  <select 
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white"
                  >
                    <option value="">Select slot</option>
                    <option value="10:00 AM">10:00 AM - 10:30 AM</option>
                    <option value="11:30 AM">11:30 AM - 12:00 PM</option>
                    <option value="04:00 PM">04:00 PM - 04:30 PM</option>
                    <option value="05:30 PM">05:30 PM - 06:00 PM</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Meeting Agenda</label>
                  <input 
                    type="text" 
                    value={bookingAgenda}
                    onChange={(e) => setBookingAgenda(e.target.value)}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 bg-brand-blue hover:bg-blue-650 text-white font-bold rounded-xl text-xs shadow transition-all"
                >
                  Schedule Video Session
                </button>
              </form>
            )}

            {upcomingCalls.length > 0 && (
              <div className="mt-6 border-t border-slate-800 pt-5 space-y-3">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Upcoming Schedules</h4>
                {upcomingCalls.map((call, idx) => (
                  <div key={idx} className="bg-brand-gray/60 p-3 rounded-lg border border-slate-850 text-xs">
                    <div className="flex justify-between font-bold text-white">
                      <span>📅 {call.date}</span>
                      <span className="text-brand-electric">⏱ {call.time}</span>
                    </div>
                    <p className="text-[10px] text-brand-textGray mt-1.5 leading-relaxed">{call.agenda}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Mentor Role Console Screen */}
          {(role === 'mentor' || role === 'admin') && (
            <div className="glass p-6 rounded-2xl border border-slate-800">
              <h3 className="font-bold text-lg text-white mb-1">Mentor Console</h3>
              <p className="text-xs text-brand-textGray mb-5">Draft weekly compliance report for client</p>

              <form onSubmit={handleMentorSubmitNotes} className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Weight Delta</label>
                    <input 
                      type="text" 
                      value={clientWeightChange}
                      onChange={(e) => setClientWeightChange(e.target.value)}
                      className="w-full p-2 rounded bg-slate-900 border border-slate-800 text-xs text-center text-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Workouts</label>
                    <input 
                      type="text" 
                      value={clientWorkoutCompliance}
                      onChange={(e) => setClientWorkoutCompliance(e.target.value)}
                      className="w-full p-2 rounded bg-slate-900 border border-slate-800 text-xs text-center text-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Diet Comp.</label>
                    <input 
                      type="text" 
                      value={clientDietCompliance}
                      onChange={(e) => setClientDietCompliance(e.target.value)}
                      className="w-full p-2 rounded bg-slate-900 border border-slate-800 text-xs text-center text-white" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Review Notes</label>
                  <textarea 
                    placeholder="Provide coaching cues and compliance targets..."
                    value={mentorNotesInput}
                    onChange={(e) => setMentorNotesInput(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white h-20 resize-none" 
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 bg-brand-blue hover:bg-blue-650 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow"
                >
                  <Plus className="w-4 h-4" /> Save Review Sheet
                </button>
              </form>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
