import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, ClipboardList, CheckSquare, Square, Play, Award, 
  Plus, Trash, Sparkles, CheckCircle2, ListFilter, UserPlus 
} from 'lucide-react';
import { 
  loadWorkoutPlans, saveWorkoutPlans, loadClientProfile, 
  saveClientProfile, getActiveUserRole, WorkoutPlan 
} from '../services/mockData';

export default function WorkoutSystem() {
  const [role, setRole] = useState('client');
  const [plans, setPlans] = useState<WorkoutPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<WorkoutPlan | null>(null);
  const [activeTab, setActiveTab] = useState('fat_loss');
  
  // Workout execution state
  const [isExecuting, setIsExecuting] = useState(false);
  const [completedExercises, setCompletedExercises] = useState<Record<number, boolean>>({});
  
  // Trainer form state
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState('fat_loss');
  const [newDifficulty, setNewDifficulty] = useState('intermediate');
  const [newDuration, setNewDuration] = useState(45);
  
  // Adding exercises list
  const [exName, setExName] = useState('');
  const [exSets, setExSets] = useState(3);
  const [addedExercises, setAddedExercises] = useState<{name: string, sets: number, reps: string, notes: string}[]>([]);
  const [exNotes, setExNotes] = useState('');

  // Fixed standard state for reps
  const [exRepsVal, setExRepsVal] = useState('12 reps');

  useEffect(() => {
    setRole(getActiveUserRole());
    const data = loadWorkoutPlans();
    setPlans(data);
    if (data.length > 0) {
      setSelectedPlan(data[0]);
    }
  }, []);

  const handleSelectPlan = (plan: WorkoutPlan) => {
    setSelectedPlan(plan);
    setIsExecuting(false);
    setCompletedExercises({});
  };

  const handleToggleExercise = (index: number) => {
    setCompletedExercises(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleStartWorkout = () => {
    setIsExecuting(true);
    setCompletedExercises({});
  };

  const handleCompleteWorkout = () => {
    if (!selectedPlan) return;
    
    // Add XP to client profile
    const client = loadClientProfile();
    client.xp += 150; // 150 XP for completing workout
    client.streak += 1;
    
    // Level up check
    const xpNeeded = client.level * 500;
    if (client.xp >= xpNeeded) {
      client.xp -= xpNeeded;
      client.level += 1;
      client.badges.push(`Level ${client.level} Achiever`);
    }

    if (!client.badges.includes("Workout Warrior")) {
      client.badges.push("Workout Warrior");
    }

    saveClientProfile(client);
    setIsExecuting(false);
    setCompletedExercises({});
    alert(`🔥 Workout Completed! Logged to history. 150 XP and +1 Workout Streak added.`);
  };

  const handleAddExerciseToPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exName) return;
    setAddedExercises([
      ...addedExercises,
      { name: exName, sets: exSets, reps: exRepsVal, notes: exNotes || 'None' }
    ]);
    setExName('');
    setExNotes('');
  };

  const handleSaveWorkoutPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc || addedExercises.length === 0) {
      alert("Please specify plan metadata and add at least 1 exercise.");
      return;
    }

    const newPlan: WorkoutPlan = {
      workoutId: `work_${Date.now()}`,
      title: newTitle,
      description: newDesc,
      category: newCategory,
      difficulty: newDifficulty,
      durationMinutes: newDuration,
      exercises: addedExercises
    };

    const updatedPlans = [...plans, newPlan];
    saveWorkoutPlans(updatedPlans);
    setPlans(updatedPlans);
    
    // Reset fields
    setNewTitle('');
    setNewDesc('');
    setAddedExercises([]);
    alert(`Workout plan "${newTitle}" created successfully! Available for assign.`);
  };

  const filteredPlans = plans.filter(p => p.category === activeTab);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 pt-24 pb-20">
      
      {/* Tab Select & Role Check Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Dumbbell className="w-6 h-6 text-brand-blue" /> Workout Library
          </h2>
          <p className="text-xs text-brand-textGray">Choose from expert-built templates or track assigned routines</p>
        </div>

        {/* Categories toggler */}
        <div className="flex gap-1.5 p-1 bg-brand-gray rounded-xl border border-slate-800 text-xs font-semibold overflow-x-auto w-full sm:w-auto">
          {[
            { id: 'fat_loss', label: 'Fat Loss' },
            { id: 'muscle_gain', label: 'Muscle Gain' },
            { id: 'home_workout', label: 'Home Calisthenics' },
            { id: 'yoga', label: 'Yoga Flow' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg transition-all shrink-0 ${
                activeTab === tab.id 
                  ? 'bg-brand-blue text-white shadow' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Program Selector & Detail Viewer */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Programs list under selected category */}
          <div className="grid sm:grid-cols-2 gap-4">
            {filteredPlans.length > 0 ? (
              filteredPlans.map((plan) => (
                <div 
                  key={plan.workoutId}
                  onClick={() => handleSelectPlan(plan)}
                  className={`p-5 rounded-2xl cursor-pointer text-left transition-all ${
                    selectedPlan?.workoutId === plan.workoutId 
                      ? 'bg-brand-blue/10 border-2 border-brand-blue' 
                      : 'glass border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <h3 className="font-bold text-base text-white">{plan.title}</h3>
                  <p className="text-xs text-brand-textGray line-clamp-2 mt-2 leading-relaxed">{plan.description}</p>
                  
                  <div className="flex justify-between items-center mt-5 text-[10px] text-slate-400 font-bold uppercase">
                    <span>{plan.difficulty}</span>
                    <span>⏱ {plan.durationMinutes} min</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 glass p-8 text-center text-xs text-slate-500 rounded-2xl">
                No custom workouts written in this tab category yet.
              </div>
            )}
          </div>

          {/* Routine Detail/Execution Screen */}
          {selectedPlan && (
            <div className="glass p-6 rounded-2xl border border-slate-800 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold text-brand-electric uppercase tracking-widest">{selectedPlan.category.replace('_', ' ')}</span>
                  <h3 className="text-xl font-bold text-white mt-1">{selectedPlan.title}</h3>
                  <p className="text-xs text-brand-textGray mt-1 leading-relaxed">{selectedPlan.description}</p>
                </div>
                
                {!isExecuting ? (
                  <button 
                    onClick={handleStartWorkout}
                    className="px-5 py-2.5 bg-brand-blue hover:bg-blue-600 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow shadow-brand-blue/10"
                  >
                    <Play className="w-4.5 h-4.5 fill-white" /> Start Workout
                  </button>
                ) : (
                  <button 
                    onClick={handleCompleteWorkout}
                    className="px-5 py-2.5 bg-green-600 hover:bg-green-700 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5" /> Submit Log (150XP)
                  </button>
                )}
              </div>

              <hr className="border-slate-800" />

              <div className="space-y-3">
                <h4 className="font-bold text-sm text-slate-350 mb-4 flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-brand-blue" /> Exercises List ({selectedPlan.exercises.length})
                </h4>
                
                {selectedPlan.exercises.map((ex, index) => (
                  <div 
                    key={index}
                    onClick={() => isExecuting && handleToggleExercise(index)}
                    className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                      isExecuting ? 'cursor-pointer hover:bg-slate-900/30' : ''
                    } ${
                      completedExercises[index] 
                        ? 'bg-brand-blue/5 border-brand-blue/30 text-slate-400' 
                        : 'bg-brand-gray/40 border-slate-850'
                    }`}
                  >
                    {isExecuting && (
                      <div className="mt-0.5 shrink-0">
                        {completedExercises[index] ? (
                          <CheckSquare className="w-5 h-5 text-brand-blue fill-brand-blue" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-600" />
                        )}
                      </div>
                    )}
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <span className={`text-sm font-bold ${completedExercises[index] ? 'line-through text-slate-500' : 'text-white'}`}>
                          {ex.name}
                        </span>
                        <span className="text-xs bg-slate-900 border border-slate-800 text-slate-300 font-mono px-2 py-0.5 rounded-lg">
                          {ex.sets} sets × {ex.reps}
                        </span>
                      </div>
                      <p className="text-[10px] text-brand-textGray mt-1">💡 Note: {ex.notes}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Trainer Admin Interface */}
        <div className="space-y-6">
          {role === 'trainer' || role === 'admin' ? (
            <div className="glass p-6 rounded-2xl border border-slate-800">
              <h3 className="font-bold text-lg text-white mb-1">Create Custom Workout</h3>
              <p className="text-xs text-brand-textGray mb-5">Build templates to assign to clients</p>
              
              <form onSubmit={handleSaveWorkoutPlan} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Workout Title</label>
                  <input 
                    type="text" 
                    placeholder="Hypertrophy Leg Day" 
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Description</label>
                  <textarea 
                    placeholder="Progressive overload set targets."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white h-16 resize-none" 
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Category</label>
                    <select 
                      value={newCategory} 
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white"
                    >
                      <option value="fat_loss">Fat Loss</option>
                      <option value="muscle_gain">Muscle Gain</option>
                      <option value="home_workout">Home</option>
                      <option value="yoga">Yoga</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Duration (Min)</label>
                    <input 
                      type="number" 
                      value={newDuration} 
                      onChange={(e) => setNewDuration(parseInt(e.target.value))}
                      className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                    />
                  </div>
                </div>

                {/* Sub-form to add exercise items */}
                <div className="p-3 bg-brand-gray rounded-xl border border-slate-850 space-y-3">
                  <h4 className="text-[10px] font-bold text-brand-electric uppercase tracking-wider">Add Exercise Item</h4>
                  
                  <div>
                    <input 
                      type="text" 
                      placeholder="Barbell Squat" 
                      value={exName}
                      onChange={(e) => setExName(e.target.value)}
                      className="w-full p-2 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <input 
                      type="number" 
                      placeholder="Sets (e.g. 4)" 
                      value={exSets || ''}
                      onChange={(e) => setExSets(parseInt(e.target.value) || 0)}
                      className="w-full p-2 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                    />
                    <input 
                      type="text" 
                      placeholder="Reps (e.g. 12 reps)" 
                      value={exRepsVal}
                      onChange={(e) => setExRepsVal(e.target.value)}
                      className="w-full p-2 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                    />
                  </div>

                  <input 
                    type="text" 
                    placeholder="Focus on depth..." 
                    value={exNotes}
                    onChange={(e) => setExNotes(e.target.value)}
                    className="w-full p-2 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white" 
                  />

                  <button 
                    type="button" 
                    onClick={handleAddExerciseToPlan}
                    className="w-full py-1.5 bg-slate-800 hover:bg-slate-755 border border-slate-700 text-white rounded-lg text-[10px] font-bold uppercase transition-all"
                  >
                    + Add Item to Routine
                  </button>
                </div>

                {/* List of pending exercises */}
                {addedExercises.length > 0 && (
                  <div className="space-y-1 bg-slate-950 p-2.5 rounded-lg text-[10px] text-slate-400 font-medium">
                    <div className="font-bold text-slate-350 mb-1">Pending Routine Structure:</div>
                    {addedExercises.map((e, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>{e.name}</span>
                        <span>{e.sets}x{e.reps}</span>
                      </div>
                    ))}
                  </div>
                )}

                <button 
                  type="submit"
                  className="w-full py-3 bg-brand-blue hover:bg-blue-650 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow shadow-brand-blue/10"
                >
                  <Plus className="w-4 h-4" /> Save Workout Template
                </button>
              </form>
            </div>
          ) : (
            <div className="glass p-6 rounded-2xl border border-slate-800 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-full blur-2xl pointer-events-none"></div>
              <Dumbbell className="w-8 h-8 text-brand-electric mx-auto mb-4" />
              <h3 className="font-bold text-base text-white">Need a custom plan?</h3>
              <p className="text-xs text-brand-textGray mt-2 leading-relaxed">
                Connect with your assigned Mentor on the consultation channels or generate new targets using the AI Fitness tool.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
