from fastapi import APIRouter, HTTPException, Query
from models.schemas import TradeRequest
from services.market_data import MarketService

router = APIRouter(prefix="/api/market", tags=["market"])

@router.get("/indices")
def get_market_indices():
    try:
        return MarketService.get_indices()
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/search/suggest")
def search_suggest(q: str = Query(..., min_length=1)):
    # Keep the mock data here for simplicity or move to a data file
    common_stocks = [
        {"symbol": "TCS.NS", "name": "Tata Consultancy Services"},
        {"symbol": "TATAMOTORS.NS", "name": "Tata Motors"},
        {"symbol": "TITAN.NS", "name": "Titan Company"},
        {"symbol": "TECHM.NS", "name": "Tech Mahindra"},
        {"symbol": "RELIANCE.NS", "name": "Reliance Industries"},
        {"symbol": "HDFCBANK.NS", "name": "HDFC Bank"},
        {"symbol": "INFY.NS", "name": "Infosys"},
        {"symbol": "ICICIBANK.NS", "name": "ICICI Bank"},
        {"symbol": "SBIN.NS", "name": "State Bank of India"},
        {"symbol": "BHARTIARTL.NS", "name": "Bharti Airtel"}
    ]
    query = q.upper()
    suggestions = [s for s in common_stocks if query in s['symbol'] or query in s['name'].upper()]
    return suggestions[:5]

@router.get("/movers")
def get_market_movers():
    return {
        "gainers": [
            {"symbol": "RELIANCE", "price": 2985.40, "change": 1.45},
            {"symbol": "TCS", "price": 3842.15, "change": 2.10},
            {"symbol": "INFY", "price": 1452.80, "change": 3.25},
            {"symbol": "HDFCBANK", "price": 1640.20, "change": 0.85}
        ],
        "losers": [
            {"symbol": "TATAMOTORS", "price": 945.30, "change": -2.15},
            {"symbol": "TITAN", "price": 3210.00, "change": -1.80},
            {"symbol": "SBI", "price": 780.45, "change": -0.50}
        ]
    }

@router.get("/sectors")
def get_sector_trends():
    return [
        {"name": "IT", "gainers": 15, "losers": 2, "change": 2.45},
        {"name": "Banking", "gainers": 10, "losers": 8, "change": 0.35},
        {"name": "Energy", "change": 1.20, "gainers": 5, "losers": 1},
        {"name": "Automobile", "change": -1.15, "gainers": 2, "losers": 12}
    ]

@router.get("/news")
def get_market_news():
    return [
        {"id": 1, "ticker": "RELIANCE", "title": "Reliance expanding green energy project in Gujarat", "time": "1h ago", "sentiment": "Positive"},
        {"id": 2, "ticker": "TCS", "title": "TCS wins $500M contract from European retailer", "time": "3h ago", "sentiment": "Positive"},
        {"id": 3, "ticker": "NIFTY", "title": "Indices open flat amid global volatility", "time": "5h ago", "sentiment": "Neutral"}
    ]

@router.get("/price/{symbol}")
def get_stock_price(symbol: str):
    try:
        return MarketService.get_stock_price(symbol)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/history/{symbol}")
def get_stock_history(symbol: str, period: str = "1mo"):
    try:
        data = MarketService.get_stock_history(symbol, period)
        if not data:
            raise HTTPException(status_code=404, detail="Historical data not found")
        return data
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/execute")
def execute_trade(trade: TradeRequest):
    return {
        "status": "success",
        "message": f"Simulated {trade.side} of {trade.quantity} shares of {trade.symbol} at ₹{trade.price}",
        "trade": trade
    }
