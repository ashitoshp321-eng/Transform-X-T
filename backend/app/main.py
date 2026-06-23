from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import auth, ai, payments, reports

app = FastAPI(
    title="Transform X API Core Gateway",
    description="Production-Ready API supporting AI coaching, Razorpay billing, and accountability reports.",
    version="1.0.0"
)

# CORS Configuration for local and production hosts
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production (e.g. ['https://transformx.vercel.app'])
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Router Mounts
app.include_router(auth.router)
app.include_router(ai.router)
app.include_router(payments.router)
app.include_router(reports.router)

@app.get("/")
async def health_check():
    return {
        "status": "healthy",
        "service": "Transform X API Core",
        "version": "1.0.0"
    }
