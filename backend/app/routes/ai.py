from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Optional
import json
import google.generativeai as genai
from app.config import GEMINI_API_KEY

router = APIRouter(prefix="/ai", tags=["AI Engine"])

class WorkoutGenRequest(BaseModel):
    age: int
    gender: str
    height: float
    weight: float
    goal: str  # e.g., fat_loss, muscle_gain, strength, home_workout, yoga, mobility
    fitness_level: str  # beginner, intermediate, advanced
    activity_level: str

class DietGenRequest(BaseModel):
    age: int
    gender: str
    height: float
    weight: float
    goal: str
    diet_type: str  # veg, non_veg, vegan, indian_veg, indian_nonveg
    activity_level: str

class ProgressPredictRequest(BaseModel):
    current_weight: float
    goal_weight: float
    weekly_workout_frequency: int
    diet_compliance_rate: float # 0 to 100

# Helper fallback workouts if AI key is missing or fails
MOCK_WORKOUTS = {
    "fat_loss": [
        {"name": "Jumping Jacks", "sets": 3, "reps": "45 seconds", "notes": "Warm-up exercise to increase heart rate."},
        {"name": "Bodyweight Squats", "sets": 4, "reps": "15 reps", "notes": "Keep chest up and squeeze glutes at the top."},
        {"name": "Push-Ups", "sets": 3, "reps": "12 reps", "notes": "Maintain a solid plank position. Modify on knees if needed."},
        {"name": "Mountain Climbers", "sets": 3, "reps": "30 seconds", "notes": "Drive knees rapidly towards chest."},
        {"name": "Plank", "sets": 3, "reps": "60 seconds", "notes": "Keep core tight and glutes engaged."}
    ],
    "muscle_gain": [
        {"name": "Goblet Squats", "sets": 4, "reps": "12 reps", "notes": "Hold dumbbell at chest level. Focus on deep range of motion."},
        {"name": "Dumbbell Bench Press", "sets": 4, "reps": "10 reps", "notes": "Control the descent, explode upwards."},
        {"name": "Bent Over Rows", "sets": 4, "reps": "10 reps", "notes": "Keep back straight, pull weights towards hips."},
        {"name": "Romanian Deadlifts", "sets": 3, "reps": "12 reps", "notes": "Hinge at hips, keep bar close to shins."},
        {"name": "Bicep Curls to Overhead Press", "sets": 3, "reps": "10 reps", "notes": "Compound movement for arms and shoulders."}
    ]
}

# Helper fallback diets
MOCK_DIETS = {
    "veg": [
        {"time": "08:00 AM", "label": "Breakfast", "items": "Oatmeal with almonds, chia seeds, and protein scoop.", "calories": 400},
        {"time": "11:30 AM", "label": "Mid-Day Snack", "items": "Greek yogurt or Paneer slices with cucumber.", "calories": 200},
        {"time": "01:30 PM", "label": "Lunch", "items": "Brown rice, mixed lentils (Dal), and steamed broccoli.", "calories": 550},
        {"time": "05:30 PM", "label": "Evening Snack", "items": "Roasted chickpeas with green tea.", "calories": 150},
        {"time": "08:30 PM", "label": "Dinner", "items": "Tofu stir-fry with bell peppers, spinach, and quinoa.", "calories": 450}
    ],
    "non_veg": [
        {"time": "08:00 AM", "label": "Breakfast", "items": "3 Egg white scramble with 1 whole egg and whole-wheat toast.", "calories": 350},
        {"time": "11:30 AM", "label": "Mid-Day Snack", "items": "Whey protein shake with a handful of walnuts.", "calories": 220},
        {"time": "01:30 PM", "label": "Lunch", "items": "Grilled chicken breast, sweet potato mash, and green salad.", "calories": 600},
        {"time": "05:30 PM", "label": "Evening Snack", "items": "Boiled eggs or canned tuna salad.", "calories": 180},
        {"time": "08:30 PM", "label": "Dinner", "items": "Baked salmon, asparagus spears, and wild rice.", "calories": 500}
    ]
}

@router.post("/generate-workout")
async def generate_workout(payload: WorkoutGenRequest):
    if not GEMINI_API_KEY:
        # Return fallback mock workouts matching requested goal
        category = payload.goal if payload.goal in MOCK_WORKOUTS else "fat_loss"
        exercises = MOCK_WORKOUTS.get(category, MOCK_WORKOUTS["fat_loss"])
        return {
            "title": f"AI Custom {payload.goal.replace('_', ' ').title()} Routine",
            "description": f"A personalized plan calibrated for a {payload.age}-year-old {payload.gender} at {payload.fitness_level} level.",
            "category": payload.goal,
            "durationMinutes": 45,
            "exercises": exercises
        }
    
    try:
        model = genai.GenerativeModel("gemini-1.5-flash")
        prompt = f"""
        Generate a personalized workout plan in JSON format.
        Client Info:
        - Age: {payload.age}
        - Gender: {payload.gender}
        - Height: {payload.height} cm
        - Weight: {payload.weight} kg
        - Goal: {payload.goal}
        - Fitness Level: {payload.fitness_level}
        - Activity Level: {payload.activity_level}

        JSON Response structure MUST match exactly:
        {{
          "title": "Workout Name",
          "description": "Short brief of the routine",
          "category": "{payload.goal}",
          "durationMinutes": 45,
          "exercises": [
            {{ "name": "Exercise 1", "sets": 3, "reps": "12 reps", "notes": "Coaching cue" }}
          ]
        }}
        Provide only valid JSON. Do not include markdown code block formatting.
        """
        response = model.generate_content(prompt)
        text = response.text.strip()
        # Strip potential markdown formatting
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
        
        data = json.loads(text.strip())
        return data
    except Exception as e:
        # Fallback in case of API exception
        print(f"Gemini API Error: {e}")
        return {
            "title": f"Dynamic {payload.goal.replace('_', ' ').title()} Routine",
            "description": "Standardized program optimized for stability and safety.",
            "category": payload.goal,
            "durationMinutes": 50,
            "exercises": MOCK_WORKOUTS.get("fat_loss")
        }

@router.post("/generate-diet")
async def generate_diet(payload: DietGenRequest):
    # Calculate simple macros locally first
    bmr = 10 * payload.weight + 6.25 * payload.height - 5 * payload.age
    if payload.gender.lower() == "male":
        bmr += 5
    else:
        bmr -= 161
    
    # Adjust for activity
    multiplier = 1.2
    if "light" in payload.activity_level.lower():
        multiplier = 1.375
    elif "mod" in payload.activity_level.lower():
        multiplier = 1.55
    elif "very" in payload.activity_level.lower():
        multiplier = 1.725
        
    maintenance = bmr * multiplier
    target_calories = maintenance
    
    if payload.goal == "fat_loss":
        target_calories -= 500
    elif payload.goal == "muscle_gain":
        target_calories += 300
        
    protein_target = payload.weight * 2.0  # 2g per kg
    fats = (target_calories * 0.25) / 9
    carbs = (target_calories - (protein_target * 4) - (fats * 9)) / 4

    target_calories = round(target_calories)
    protein_target = round(protein_target)
    carbs = round(max(carbs, 50))
    fats = round(fats)

    if not GEMINI_API_KEY:
        diet_type_key = "veg" if "veg" in payload.diet_type.lower() else "non_veg"
        meals = MOCK_DIETS.get(diet_type_key, MOCK_DIETS["veg"])
        return {
            "dietType": payload.diet_type,
            "dailyCalories": target_calories,
            "proteinGrams": protein_target,
            "carbsGrams": carbs,
            "fatsGrams": fats,
            "meals": meals
        }

    try:
        model = genai.GenerativeModel("gemini-1.5-flash")
        prompt = f"""
        Generate a personalized nutrition plan in JSON format.
        Client Info:
        - Age: {payload.age}
        - Gender: {payload.gender}
        - Height: {payload.height} cm
        - Weight: {payload.weight} kg
        - Goal: {payload.goal}
        - Diet Preference: {payload.diet_type} (e.g. Vegetarian, Non-Vegetarian, Vegan, Indian)
        - Target Calories: {target_calories}
        - Target Protein: {protein_target}g

        JSON Response structure MUST match exactly:
        {{
          "dietType": "{payload.diet_type}",
          "dailyCalories": {target_calories},
          "proteinGrams": {protein_target},
          "carbsGrams": {carbs},
          "fatsGrams": {fats},
          "meals": [
            {{ "time": "08:00 AM", "label": "Breakfast", "items": "Description of food items", "calories": 350 }}
          ]
        }}
        Provide only valid JSON. Do not include markdown formatting.
        """
        response = model.generate_content(prompt)
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
        
        return json.loads(text.strip())
    except Exception as e:
        print(f"Gemini API Error: {e}")
        return {
            "dietType": payload.diet_type,
            "dailyCalories": target_calories,
            "proteinGrams": protein_target,
            "carbsGrams": carbs,
            "fatsGrams": fats,
            "meals": MOCK_DIETS.get("veg")
        }

@router.post("/predict-progress")
async def predict_progress(payload: ProgressPredictRequest):
    diff = payload.current_weight - payload.goal_weight
    direction = "lose" if diff > 0 else "gain"
    abs_diff = abs(diff)
    
    # Simple mathematical projection
    # Assume 0.5kg weight change per week on average compliance
    weekly_rate = 0.5 * (payload.diet_compliance_rate / 100.0) * (0.7 + (payload.weekly_workout_frequency * 0.1))
    weekly_rate = max(weekly_rate, 0.1)  # minimum movement
    
    weeks_needed = round(abs_diff / weekly_rate, 1)
    weeks_needed = max(weeks_needed, 1.0)
    
    timeline = []
    weight_tracker = payload.current_weight
    for i in range(1, int(weeks_needed) + 2):
        if direction == "lose":
            weight_tracker -= weekly_rate
            if weight_tracker < payload.goal_weight:
                weight_tracker = payload.goal_weight
        else:
            weight_tracker += weekly_rate
            if weight_tracker > payload.goal_weight:
                weight_tracker = payload.goal_weight
        
        timeline.append({
            "week": i,
            "predictedWeight": round(weight_tracker, 1)
        })
        if weight_tracker == payload.goal_weight:
            break

    message = f"Based on your diet compliance of {payload.diet_compliance_rate}% and training {payload.weekly_workout_frequency} times a week, you will reach your goal weight of {payload.goal_weight}kg in approximately {weeks_needed} weeks."

    return {
        "weeksNeeded": weeks_needed,
        "message": message,
        "timeline": timeline
    }
