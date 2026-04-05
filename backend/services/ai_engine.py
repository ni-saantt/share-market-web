import random
from typing import List, Dict

class AIEngine:
    @staticmethod
    def get_analysis(symbol: str):
        # Mock analysis - to be replaced by the user's XGBoost/SHAP model
        confidence = random.randint(65, 95)
        prediction = "Profit" if confidence > 75 else "Stable"
        
        risk_factors = [
            {"factor": "Entry Price", "impact": "Positive", "details": "Current price is 3% below 20-day EMA."},
            {"factor": "Market Volatility", "impact": "Negative", "details": "High VIX suggests potential stop-loss hit."},
            {"factor": "Behavioral Match", "impact": "Positive", "details": "Historical success rate in similar wedges is high."}
        ]
        
        warning = None
        if confidence < 70:
            warning = "You are repeating a pattern of buying near resistance levels seen in your Oct 2023 trades."

        return {
            "symbol": symbol,
            "prediction": prediction,
            "confidence_score": confidence,
            "risk_level": "Medium" if confidence < 80 else "Low",
            "risk_factors": risk_factors,
            "behavioral_warning": warning
        }
