import React, { useState, useEffect } from 'react';
import {
  Apple, UtensilsCrossed, Calendar, HelpCircle, Check, Plus,
  Flame, Sparkles, Scale, Info, RefreshCw
} from 'lucide-react';
import {
  loadDietPlans, saveDietPlans, loadClientProfile,
  saveClientProfile, DietPlan
} from '../services/mockData';

export default function NutritionSystem() {
  const [dietPlans, setDietPlans] = useState<DietPlan[]>([]);
  const [profile, setProfile] = useState<any>(null);

  // Food diary logging states
  const [mealLabel, setMealLabel] = useState('breakfast');
  const [foodItem, setFoodItem] = useState('');
  const [foodCalories, setFoodCalories] = useState('');
  const [foodProtein, setFoodProtein] = useState('');
  const [foodCarbs, setFoodCarbs] = useState('');
  const [foodFats, setFoodFats] = useState('');
  const [loggedMeals, setLoggedMeals] = useState<{ label: string, item: string, cal: number }[]>([]);

  // Selected active diet preference filter
  const [dietFilter, setDietFilter] = useState<'veg' | 'non_veg'>('veg');

  useEffect(() => {
    const data = loadDietPlans();
    setDietPlans(data);
    const prof = loadClientProfile();
    setProfile(prof);

    // Initial mock logged meals
    setLoggedMeals([
      { label: 'breakfast', item: 'Sprouted Moong Chilla (2) with paneer', cal: 350 },
      { label: 'lunch', item: 'Paneer bhurji & brown rice', cal: 550 }
    ]);
  }, []);

  if (!profile) return <div className="p-8 text-center text-slate-400">Loading Nutrition System...</div>;

  const handleLogMeal = (e: React.FormEvent) => {
    e.preventDefault();
    const calories = parseInt(foodCalories);
    const protein = parseInt(foodProtein) || 0;
    const carbs = parseInt(foodCarbs) || 0;
    const fats = parseInt(foodFats) || 0;

    if (isNaN(calories) || calories <= 0 || !foodItem) {
      alert("Please enter a valid food item and calorie amount.");
      return;
    }

    const updated = { ...profile };
    updated.caloriesConsumedToday += calories;
    updated.proteinTargetGrams = Math.max(updated.proteinTargetGrams, 0); // safe check

    // Add XP rewards
    updated.xp += 15;
    if (!updated.badges.includes("Macro Tracker")) {
      updated.badges.push("Macro Tracker");
    }

    // Level up check
    const xpNeeded = updated.level * 500;
    if (updated.xp >= xpNeeded) {
      updated.xp -= xpNeeded;
      updated.level += 1;
    }

    saveClientProfile(updated);
    setProfile(updated);

    // Add to local UI array list
    setLoggedMeals([
      ...loggedMeals,
      { label: mealLabel, item: foodItem, cal: calories }
    ]);

    // Reset fields
    setFoodItem('');
    setFoodCalories('');
    setFoodProtein('');
    setFoodCarbs('');
    setFoodFats('');
    alert(`Meal logged! ${calories} calories added to daily consumption. 15 XP gained.`);
  };

  const handleClearTodayLogs = () => {
    const updated = { ...profile };
    updated.caloriesConsumedToday = 0;
    saveClientProfile(updated);
    setProfile(updated);
    setLoggedMeals([]);
    alert("Food diary reset for today.");
  };

  const activePlan = dietPlans.find(d => d.dietType === dietFilter) || dietPlans[0];
  const progressPercent = Math.min((profile.caloriesConsumedToday / profile.dailyCalorieGoal) * 100, 100);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 pt-24 pb-20">

      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <Apple className="w-6 h-6 text-brand-electric" /> Nutrition & Macros
        </h2>
        <p className="text-xs text-brand-textGray">Log calorie inputs or browse AI-generated menu plates</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* Left Column: Macro Analytics & Food Logger */}
        <div className="lg:col-span-2 space-y-6">

          {/* Calorie Progress Card */}
          <div className="glass p-6 rounded-2xl border border-slate-800 space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg text-white">Daily Calorie Budget</h3>
                <p className="text-xs text-brand-textGray">Logged vs Target calories</p>
              </div>
              <button
                onClick={handleClearTodayLogs}
                className="text-[10px] text-brand-textGray hover:text-white font-semibold flex items-center gap-1 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset Logs
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 items-center">
              <div className="text-center sm:text-left">
                <span className="text-3xl font-extrabold text-white">{profile.caloriesConsumedToday}</span>
                <span className="text-xs text-brand-textGray block mt-0.5">kcal Consumed</span>
              </div>

              <div className="text-center">
                <span className="text-xs text-slate-500 font-bold block mb-1">Target Calorie Deficit</span>
                <span className="text-lg font-bold text-brand-electric">{profile.dailyCalorieGoal} kcal</span>
              </div>

              <div className="text-center sm:text-right">
                <span className="text-2xl font-extrabold text-white">
                  {Math.max(profile.dailyCalorieGoal - profile.caloriesConsumedToday, 0)}
                </span>
                <span className="text-xs text-brand-textGray block mt-0.5">kcal Remaining</span>
              </div>
            </div>

            {/* Visual Progress Line */}
            <div className="space-y-2">
              <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-850">
                <div
                  className="h-full bg-gradient-to-r from-brand-blue to-brand-electric transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                <span>0%</span>
                <span>{Math.round(progressPercent)}% Budget Used</span>
                <span>100%</span>
              </div>
            </div>
          </div>

          {/* Interactive Food Diary Log Form */}
          <div className="glass p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-lg text-white mb-1 flex items-center gap-2">
              <UtensilsCrossed className="w-5 h-5 text-brand-blue" /> Food Diary Logger
            </h3>
            <p className="text-xs text-brand-textGray mb-5">Add meals to calculate active calorie consumption.</p>

            <form onSubmit={handleLogMeal} className="space-y-4">
              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Meal Period</label>
                  <select
                    value={mealLabel}
                    onChange={(e) => setMealLabel(e.target.value)}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white"
                  >
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="snack">Snack</option>
                    <option value="dinner">Dinner</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Food Item Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Oats with almonds and banana"
                    value={foodItem}
                    onChange={(e) => setFoodItem(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Calories (kcal)</label>
                  <input
                    type="number"
                    placeholder="350"
                    value={foodCalories}
                    onChange={(e) => setFoodCalories(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Protein (g)</label>
                  <input
                    type="number"
                    placeholder="25"
                    value={foodProtein}
                    onChange={(e) => setFoodProtein(e.target.value)}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Carbs (g)</label>
                  <input
                    type="number"
                    placeholder="45"
                    value={foodCarbs}
                    onChange={(e) => setFoodCarbs(e.target.value)}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Fats (g)</label>
                  <input
                    type="number"
                    placeholder="8"
                    value={foodFats}
                    onChange={(e) => setFoodFats(e.target.value)}
                    className="w-full p-2.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-brand-blue hover:bg-blue-650 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow"
              >
                <Plus className="w-4 h-4" /> Save Meal Entry (15 XP)
              </button>
            </form>
          </div>

        </div>

        {/* Right Column: AI Diets Plates (Indian Veg / Non-Veg options) */}
        <div className="space-y-6">

          <div className="glass p-6 rounded-2xl border border-slate-800 space-y-5">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-electric" /> Recommended Menu
              </h3>

              {/* Diet filter toggles */}
              <div className="flex bg-slate-900 rounded-lg p-0.5 border border-slate-800 text-[10px] font-bold">
                <button
                  onClick={() => setDietFilter('veg')}
                  className={`px-2 py-1 rounded ${dietFilter === 'veg' ? 'bg-brand-blue text-white' : 'text-slate-400'}`}
                >
                  Veg
                </button>
                <button
                  onClick={() => setDietFilter('non_veg')}
                  className={`px-2 py-1 rounded ${dietFilter === 'non_veg' ? 'bg-brand-blue text-white' : 'text-slate-400'}`}
                >
                  Non-Veg
                </button>
              </div>
            </div>

            <div className="p-3 bg-brand-gray rounded-xl border border-slate-855 text-[10px] flex justify-between items-center">
              <div>
                <span className="text-slate-400 font-medium">Diet Type: </span>
                <span className="text-white font-bold capitalize">{activePlan.dietType.replace('_', ' ')}</span>
              </div>
              <div className="flex gap-3 text-slate-300 font-mono font-bold">
                <span>P: {activePlan.proteinGrams}g</span>
                <span>C: {activePlan.carbsGrams}g</span>
                <span>F: {activePlan.fatsGrams}g</span>
              </div>
            </div>

            <div className="space-y-3">
              {activePlan.meals.map((meal, idx) => (
                <div key={idx} className="bg-slate-900/40 border border-slate-850 p-4 rounded-xl">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-white">{meal.label}</span>
                    <span className="text-[10px] bg-brand-blue/15 text-brand-electric border border-brand-blue/20 px-2 py-0.5 rounded-full font-bold">
                      {meal.calories} kcal
                    </span>
                  </div>
                  <p className="text-[10px] text-brand-textGray mt-1.5 leading-relaxed">{meal.items}</p>
                  <span className="text-[9px] text-slate-500 font-semibold block mt-1">⏱ Recommended Time: {meal.time}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
