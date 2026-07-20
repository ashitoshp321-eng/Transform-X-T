from fastapi import HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from firebase_admin import auth
from typing import Optional, List

security = HTTPBearer(auto_error=False)

def get_current_user(credentials: Optional[HTTPAuthorizationCredentials] = Depends(security)):
    from app.config import firebase_initialized, get_db
    
    if not firebase_initialized:
        # Fallback simulated user for local previews/testing without Firebase configuration
        return {
            "uid": "client_demo_1",
            "email": "client@transformx.com",
            "role": "client",
            "displayName": "Anuj Kashyap",
            "isSimulated": True
        }
        
    if not credentials:
        raise HTTPException(status_code=401, detail="Missing Authorization Bearer token")
        
    token = credentials.credentials
    try:
        decoded_token = auth.verify_id_token(token)
        uid = decoded_token.get("uid")
        
        # Read the user's mapped role from the database
        db = get_db()
        role = "client"
        if db:
            user_doc = db.collection("users").document(uid).get()
            if user_doc.exists:
                role = user_doc.to_dict().get("role", "client")
                
        decoded_token["role"] = role
        return decoded_token
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Invalid or expired ID token: {str(e)}")

def require_role(allowed_roles: List[str]):
    def role_checker(current_user: dict = Depends(get_current_user)):
        user_role = current_user.get("role", "client")
        if user_role not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access denied: Insufficient permissions")
        return current_user
    return role_checker
