from fastapi import APIRouter
from services.ai_engine import AIEngine

router = APIRouter(prefix="/api/ai", tags=["ai"])

@router.get("/analysis/{symbol}")
def get_ai_analysis(symbol: str):
    """
    Bridge to the AIQuant Intelligent Analysis.
    Returns prediction and SHAP-based risk insights.
    """
    return AIEngine.get_analysis(symbol)
