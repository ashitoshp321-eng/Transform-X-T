from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import Optional
from app.config import get_db

router = APIRouter(prefix="/auth", tags=["Auth & User Sync"])

class UserRegisterRequest(BaseModel):
    uid: str
    email: str
    role: str  # client, trainer, mentor, nutritionist, admin, super_admin
    displayName: Optional[str] = ""

@router.post("/register")
async def register_user(payload: UserRegisterRequest):
    db = get_db()
    
    # If Firestore is not initialized/accessible, return mock response
    if not db:
        return {
            "success": True,
            "message": "User registered in simulation mode.",
            "user": {
                "uid": payload.uid,
                "email": payload.email,
                "role": payload.role,
                "displayName": payload.displayName
            }
        }
        
    try:
        user_ref = db.collection("users").document(payload.uid)
        profile_ref = db.collection("profiles").document(payload.uid)
        
        user_ref.set({
            "uid": payload.uid,
            "email": payload.email,
            "role": payload.role,
            "createdAt": "timestamp"
        })
        
        profile_ref.set({
            "userId": payload.uid,
            "displayName": payload.displayName or payload.email.split("@")[0],
            "photoURL": f"https://api.dicebear.com/7.x/adventurer/svg?seed={payload.uid}",
            "phoneNumber": "",
            "bio": "Ready for transformation!"
        })
        
        # Initialize client structure if role is client
        if payload.role == "client":
            client_ref = db.collection("clients").document(payload.uid)
            client_ref.set({
                "clientId": payload.uid,
                "age": 25,
                "gender": "male",
                "height": 175,
                "weight": 70.0,
                "goal": "fat_loss",
                "fitnessLevel": "beginner",
                "activityLevel": "moderately_active",
                "bmi": 22.8,
                "bmr": 1600,
                "dailyCalorieGoal": 2000,
                "proteinTargetGrams": 140,
                "assignedTrainerId": None,
                "assignedMentorId": None,
                "xp": 0,
                "level": 1,
                "streak": 0,
                "badges": [],
                "subscriptionTier": "free"
            })
            
        return {"success": True, "message": "User and profile generated successfully."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to sync user: {str(e)}")

@router.get("/profile/{uid}")
async def get_profile(uid: str):
    db = get_db()
    if not db:
        return {
            "uid": uid,
            "role": "client",
            "displayName": "Demo Member",
            "photoURL": "https://api.dicebear.com/7.x/adventurer/svg?seed=demomember",
            "subscriptionTier": "transformation",
            "isSimulated": True
        }
        
    try:
        profile_doc = db.collection("profiles").document(uid).get()
        user_doc = db.collection("users").document(uid).get()
        
        if not profile_doc.exists or not user_doc.exists:
            raise HTTPException(status_code=404, detail="Profile not found")
            
        role = user_doc.to_dict().get("role", "client")
        profile_data = profile_doc.to_dict()
        profile_data["role"] = role
        
        return profile_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading profile: {str(e)}")
