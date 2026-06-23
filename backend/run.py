import uvicorn
import os
from dotenv import load_dotenv

# Pre-load env from backend base path
load_dotenv()

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")
    print(f"Starting Transform X API Gateway on http://{host}:{port} ...")
    uvicorn.run("app.main:app", host=host, port=port, reload=True)
