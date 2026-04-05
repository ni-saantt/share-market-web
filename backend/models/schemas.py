from pydantic import BaseModel
from typing import List, Dict, Optional

class TradeRequest(BaseModel):
    symbol: str
    quantity: int
    side: str  # "BUY" or "SELL"
    price: float

class RiskFactor(BaseModel):
    factor: str
    impact: str
    details: str

class AIAnalysis(BaseModel):
    symbol: str
    prediction: str
    confidence_score: int
    risk_level: str
    risk_factors: List[RiskFactor]
    behavioral_warning: Optional[str] = None
