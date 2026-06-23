import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, Droplet, Flame, FlameKindling, ShieldAlert, Award, Star, 
  RotateCcw, Sparkles, Plus, Calendar, Compass, User, Clipboard 
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { loadClientProfile, saveClientProfile, ClientProfile } from '../services/mockData';

export default function ClientDashboard() {
  const [profile, setProfile] = useState<ClientProfile | null>(null);
  
  // Interactive trackers local state
  const [waterToday, setWaterToday] = useState(2500);
  const [sleepHours, setSleepHours] = useState(7);
  const [logWeight, setLogWeight] = useState('');
  
  // AI Form state
  const [age, setAge] = useState(26);
  const [gender, setGender] = useState('male');
  const [height, setHeight] = useState(178);
  const [weight, setWeight] = useState(82.5);
  const [goal, setGoal] = useState('fat_loss');
  const [fitnessLevel, setFitnessLevel] = useState('intermediate');
  const [activityLevel, setActivityLevel] = useState('moderately_active');
  const [aiGenerating, setAiGenerating] = useState(false);

  useEffect(() => {
    const data = loadClientProfile();
    setProfile(data);
    setWaterToday(data.waterHistory[data.waterHistory.length - 1]?.intakeMl || 2000);
    setSleepHours(data.sleepHistory[data.sleepHistory.length - 1]?.hours || 7);
  }, []);

  if (!profile) return <div className="p-8 text-center text-slate-400">Loading Client Dashboard...</div>;

  // Add water log
  const handleAddWater = (amount: number) => {
    const updated = { ...profile };
    const todayIndex = updated.waterHistory.length - 1;
    updated.waterHistory[todayIndex].intakeMl += amount;
    setWaterToday(updated.waterHistory[todayIndex].intakeMl);
    
    // Gain 5 XP for drinking water
    updated.xp += 5;
    checkLevelUp(updated);
    saveClientProfile(updated);
    setProfile(updated);
  };

  // Add weight log entry
  const handleAddWeight = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(logWeight);
    if (isNaN(w) || w <= 0) return;

    const updated = { ...profile };
    const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    updated.weightHistory.push({ date: dateStr, weight: w });
    updated.weight = w;
    
    // Recalculate BMI
    const hMeter = updated.height / 100;
    updated.bmi = parseFloat((w / (hMeter * hMeter)).toFixed(1));
    
    // Gain 20 XP
    updated.xp += 20;
    checkLevelUp(updated);
    
    saveClientProfile(updated);
    setProfile(updated);
    setLogWeight('');
    alert("New Weight logged successfully! 20 XP gained.");
  };

  // Check level boundaries
  const checkLevelUp = (prof: ClientProfile) => {
    const xpNeeded = prof.level * 500;
    if (prof.xp >= xpNeeded) {
      prof.xp -= xpNeeded;
      prof.level += 1;
      
      // Assign new badge
      const newBadge = `Level ${prof.level} Champion`;
      if (!prof.badges.includes(newBadge)) {
        prof.badges.push(newBadge);
      }
      alert(`🎉 LEVEL UP! You reached Level ${prof.level}!`);
    }
  };

  // Run AI Assessment calculations
  const handleAiAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    setAiGenerating(true);

    setTimeout(() => {
      setAiGenerating(false);
      
      // Calculate BMR (Mifflin-St Jeor Equation)
      let calculatedBmr = 10 * weight + 6.25 * height - 5 * age;
      if (gender === 'male') {
        calculatedBmr += 5;
      } else {
        calculatedBmr -= 161;
      }

      // Calculate calorie targets matching goals
      let calorieMultiplier = 1.2;
      if (activityLevel === 'lightly_active') calorieMultiplier = 1.375;
      if (activityLevel === 'moderately_active') calorieMultiplier = 1.55;
      if (activityLevel === 'very_active') calorieMultiplier = 1.725;

      const maintenance = calculatedBmr * calorieMultiplier;
      let targetCalories = maintenance;
      if (goal === 'fat_loss') targetCalories -= 500;
      if (goal === 'muscle_gain') targetCalories += 300;

      const protein = weight * 2.0; // 2g/kg bodyweight
      const hMeter = height / 100;
      const bmiCalc = weight / (hMeter * hMeter);

      const updated = {
        ...profile,
        age,
        gender,
        height,
        weight,
        goal,
        fitnessLevel,
        activityLevel,
        bmi: parseFloat(bmiCalc.toFixed(1)),
        bmr: Math.round(calculatedBmr),
        dailyCalorieGoal: Math.round(targetCalories),
        proteinTargetGrams: Math.round(protein),
        xp: profile.xp + 100 // reward for assessment
      };

      if (!updated.badges.includes("AI Certified")) {
        updated.badges.push("AI Certified");
      }
      
      checkLevelUp(updated);
      saveClientProfile(updated);
      setProfile(updated);
      alert("AI assessment compiled! Daily targets, BMR, and recommended macros updated.");
    }, 1200);
  };

  // Simple custom Tooltip component for Recharts
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass p-3 rounded-lg border border-slate-700 text-xs">
          <p className="font-semibold text-slate-350">{payload[0].payload.date}</p>
          <p className="text-brand-electric font-bold">{payload[0].value} kg</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 pt-24 pb-20">
      
      {/* Top Banner & Stats Overview */}
      <div className="glass p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-48 h-48 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-brand-blue/15 border-2 border-brand-blue/30 flex items-center justify-center text-2xl font-bold uppercase overflow-hidden">
            <img src={profile.photoURL} alt={profile.displayName} className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white">{profile.displayName}</h2>
              <span className="text-[10px] bg-brand-blue/20 text-brand-electric border border-brand-blue/30 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                {profile.subscriptionTier}
              </span>
            </div>
            <p className="text-xs text-brand-textGray mt-0.5">{profile.email}</p>
          </div>
        </div>

        {/* Level Progress Banner */}
        <div className="flex items-center gap-6 w-full md:w-auto">
          <div className="bg-brand-gray/80 px-4 py-3 rounded-xl border border-slate-800 text-center shrink-0">
            <span className="block text-[10px] font-bold text-slate-500 uppercase">Level</span>
            <span className="text-2xl font-extrabold text-brand-electric">{profile.level}</span>
          </div>
          <div className="w-full md:w-48 space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-slate-400">
              <span>XP Level Goal</span>
              <span>{profile.xp} / {profile.level * 500} XP</span>
            </div>
            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div 
                className="h-full bg-brand-blue transition-all duration-300"
                style={{ width: `${Math.min((profile.xp / (profile.level * 500)) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Key Metrics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Current Weight", val: `${profile.weight} kg`, sub: `Goal: 72 kg` },
          { label: "BMI Ratio", val: profile.bmi, sub: profile.bmi < 25 ? "Normal Range" : "Overweight Range" },
          { label: "Daily Calorie Goal", val: `${profile.dailyCalorieGoal} kcal`, sub: `BMR base: ${profile.bmr}` },
          { label: "Protein Target", val: `${profile.proteinTargetGrams} g`, sub: "Hypertrophy speed" },
          { label: "Training Streak", val: `${profile.streak} Days`, sub: "Daily target active" }
        ].map((item, idx) => (
          <div key={idx} className="glass p-5 rounded-xl border border-slate-800">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{item.label}</span>
            <span className="block text-xl font-extrabold text-white mt-1.5">{item.val}</span>
            <span className="text-[10px] text-brand-textGray block mt-0.5">{item.sub}</span>
          </div>
        ))}
      </div>

      {/* Main Content Layout */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left Column: Trackers & Analytics */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Weight Progression Chart */}
          <div className="glass p-6 rounded-2xl border border-slate-800">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-bold text-lg text-white">Weight Progression</h3>
                <p className="text-xs text-brand-textGray">Chronological timeline tracking body composition delta</p>
              </div>
              
              {/* Inline weight logging */}
              <form onSubmit={handleAddWeight} className="flex gap-2">
                <input 
                  type="number" 
                  step="0.1" 
                  placeholder="80.5" 
                  value={logWeight}
                  onChange={(e) => setLogWeight(e.target.value)}
                  className="w-20 p-2 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                />
                <button type="submit" className="p-2 bg-brand-blue hover:bg-blue-600 rounded-lg text-xs font-bold transition-all">
                  Log kg
                </button>
              </form>
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={profile.weightHistory} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0052FF" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#0052FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#475569" fontSize={10} tickLine={false} />
                  <YAxis domain={['dataMin - 2', 'dataMax + 2']} stroke="#475569" fontSize={10} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="weight" stroke="#0052FF" strokeWidth={2} fillOpacity={1} fill="url(#colorWeight)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Interactive Water & Sleep Logger Widgets */}
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Water Tracker Widget */}
            <div className="glass p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-white flex items-center gap-2">
                    <Droplet className="w-5 h-5 text-brand-electric" /> Water Intake
                  </h4>
                  <span className="text-xs font-semibold text-brand-electric">{waterToday} / 3500 ml</span>
                </div>
                
                <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800 mb-6">
                  <div 
                    className="h-full bg-brand-electric transition-all"
                    style={{ width: `${Math.min((waterToday / 3500) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex gap-2">
                {[250, 500, 750].map((ml) => (
                  <button 
                    key={ml}
                    onClick={() => handleAddWater(ml)}
                    className="flex-1 py-2 bg-brand-gray hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-lg text-xs font-semibold text-white transition-all flex items-center justify-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5 text-brand-electric" /> {ml}ml
                  </button>
                ))}
              </div>
            </div>

            {/* Sleep Tracker Widget */}
            <div className="glass p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-brand-blue" /> Rest & Recovery
                  </h4>
                  <span className="text-xs font-semibold text-brand-blue">{sleepHours} Hours Logged</span>
                </div>
                
                <p className="text-xs text-brand-textGray leading-relaxed mb-6">
                  A high sleep duration is required to trigger post-workout protein synthesis. Aim for 7-8 hours.
                </p>
              </div>

              <div className="flex items-center justify-between bg-brand-gray p-2 rounded-xl border border-slate-800">
                <button 
                  onClick={() => {
                    const updated = { ...profile };
                    const lastIndex = updated.sleepHistory.length - 1;
                    if (updated.sleepHistory[lastIndex].hours > 1) {
                      updated.sleepHistory[lastIndex].hours -= 0.5;
                      setSleepHours(updated.sleepHistory[lastIndex].hours);
                      saveClientProfile(updated);
                      setProfile(updated);
                    }
                  }} 
                  className="px-3 py-1 bg-slate-900 rounded-lg text-xs font-bold hover:bg-slate-850"
                >
                  -0.5h
                </button>
                <span className="text-xs font-bold font-mono">{sleepHours} hrs</span>
                <button 
                  onClick={() => {
                    const updated = { ...profile };
                    const lastIndex = updated.sleepHistory.length - 1;
                    updated.sleepHistory[lastIndex].hours += 0.5;
                    setSleepHours(updated.sleepHistory[lastIndex].hours);
                    updated.xp += 5;
                    checkLevelUp(updated);
                    saveClientProfile(updated);
                    setProfile(updated);
                  }}
                  className="px-3 py-1 bg-brand-blue text-white rounded-lg text-xs font-bold hover:bg-blue-600"
                >
                  +0.5h
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: AI Fitness Assessment & Gamified Badges */}
        <div className="space-y-6">
          
          {/* AI Assessment Widget */}
          <div className="glass p-6 rounded-2xl border border-slate-800 relative">
            <div className="absolute right-4 top-4 bg-brand-blue/15 p-2 rounded-lg border border-brand-blue/20">
              <Sparkles className="w-4 h-4 text-brand-electric" />
            </div>
            
            <h3 className="font-bold text-lg text-white mb-1">AI Fitness Assessment</h3>
            <p className="text-xs text-brand-textGray mb-6">Recalibrate calorie guidelines and targeting algorithm</p>
            
            <form onSubmit={handleAiAssessment} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Age</label>
                  <input 
                    type="number" 
                    value={age} 
                    onChange={(e) => setAge(parseInt(e.target.value))}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Gender</label>
                  <select 
                    value={gender} 
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Height (cm)</label>
                  <input 
                    type="number" 
                    value={height} 
                    onChange={(e) => setHeight(parseFloat(e.target.value))}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={weight} 
                    onChange={(e) => setWeight(parseFloat(e.target.value))}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Primary Target Goal</label>
                <select 
                  value={goal} 
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white"
                >
                  <option value="fat_loss">Fat Loss (Deficit)</option>
                  <option value="muscle_gain">Muscle Gain (Surplus)</option>
                  <option value="strength">Pure Lift Strength</option>
                  <option value="yoga">Yoga & Balance</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Activity Level</label>
                <select 
                  value={activityLevel} 
                  onChange={(e) => setActivityLevel(e.target.value)}
                  className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white"
                >
                  <option value="sedentary">Sedentary (No Exercise)</option>
                  <option value="lightly_active">Lightly Active (1-2 days)</option>
                  <option value="moderately_active">Moderately Active (3-5 days)</option>
                  <option value="very_active">Very Active (Heavy training)</option>
                </select>
              </div>

              <button 
                type="submit" 
                disabled={aiGenerating}
                className="w-full py-3 bg-brand-blue hover:bg-blue-650 disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow shadow-brand-blue/10 transition-all mt-4"
              >
                {aiGenerating ? (
                  <>Processing Metrics...</>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-brand-electric" /> Generate Program
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Gamified Badges Earned Container */}
          <div className="glass p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-lg text-white mb-1 flex items-center gap-2">
              <Award className="w-5 h-5 text-brand-electric" /> Achievements Earned
            </h3>
            <p className="text-xs text-brand-textGray mb-6">Earn badges by logging meals, water, and workouts.</p>
            
            <div className="grid grid-cols-3 gap-3">
              {profile.badges.length > 0 ? (
                profile.badges.map((badge, index) => (
                  <div key={index} className="bg-brand-gray border border-slate-850 p-2.5 rounded-xl text-center flex flex-col items-center justify-center">
                    <div className="bg-brand-blue/15 p-2 rounded-lg border border-brand-blue/20 mb-1.5">
                      <Star className="w-4 h-4 text-brand-electric fill-brand-electric" />
                    </div>
                    <span className="text-[9px] font-bold text-white block whitespace-nowrap overflow-hidden text-ellipsis w-full">
                      {badge}
                    </span>
                  </div>
                ))
              ) : (
                <div className="col-span-3 text-center text-xs text-slate-500 py-4">No achievements unlocked yet.</div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
