import os
from dotenv import load_dotenv
import firebase_admin
from firebase_admin import credentials, firestore
import google.generativeai as genai

# Load .env file
load_dotenv()

# App Configuration
PORT = int(os.getenv("PORT", 8000))
ENV = os.getenv("ENV", "development")

# Razorpay Configuration
RAZORPAY_KEY_ID = os.getenv("RAZORPAY_KEY_ID", "rzp_test_mockKey123")
RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET", "mockSecret456")

# Gemini AI Configuration
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

# Firebase Init
db = None
firebase_initialized = False

# Try initializing Firebase
firebase_cred_path = os.getenv("FIREBASE_CREDENTIALS_PATH", "")

try:
    if firebase_cred_path and os.path.exists(firebase_cred_path):
        cred = credentials.Certificate(firebase_cred_path)
        firebase_admin.initialize_app(cred)
        db = firestore.client()
        firebase_initialized = True
        print("Firebase Admin initialized successfully using credentials file.")
    else:
        # Attempt default initialization (for App Engine/Cloud Run service accounts)
        firebase_admin.initialize_app()
        db = firestore.client()
        firebase_initialized = True
        print("Firebase Admin initialized successfully using default credentials.")
except Exception as e:
    print(f"Warning: Firebase Admin could not be initialized: {e}")
    print("Backend will run in Hybrid/Simulation fallback mode.")

def get_db():
    return db
