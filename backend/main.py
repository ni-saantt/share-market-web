import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.market_routes import router as market_router
from routes.ai import router as ai_router

app = FastAPI(title="AIQuant Professional API", version="1.3.0")

# CORS setup for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Connect Routes
app.include_router(market_router, prefix="/market")
app.include_router(ai_router) # AI Analysis / Intelligence

@app.get("/")
def read_root():
    return {
        "status": "online",
        "message": "AIQuant Fintech Backend reached",
        "endpoints": ["/market/top-movers", "/market/most-traded", "/api/ai/analysis/{symbol}"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
