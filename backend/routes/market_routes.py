from fastapi import APIRouter, Query
import yfinance as yf
from services.market_data import get_multiple_stocks
from services.indicators import calculate_rsi, calculate_macd

router = APIRouter()

# sample stocks (you can expand later)
STOCKS = ["TCS.NS", "RELIANCE.NS", "INFY.NS", "HDFCBANK.NS", "TATAMOTORS.NS", "TITAN.NS"]

@router.get("/indices")
def get_market_indices():
    symbols = {
        "NIFTY 50": "^NSEI", 
        "SENSEX": "^BSESN",
        "BANK NIFTY": "^NSEBANK"
    }
    results = []
    for name, sym in symbols.items():
        try:
            t = yf.Ticker(sym)
            info = t.fast_info
            hist = t.history(period="2d")
            prev = hist['Close'].iloc[0] if not hist.empty else info.last_price
            
            results.append({
                "name": name,
                "symbol": sym,
                "value": round(info.last_price, 2),
                "change": round(info.last_price - prev, 2),
                "change_pct": round(((info.last_price - prev) / prev) * 100, 2)
            })
        except:
            continue
    return results

import requests

@router.get("/search/suggest")
def search_suggest(q: str = Query(..., min_length=1)):
    try:
        # Use region=IN and lang=en-IN to prioritize Indian stocks
        url = f"https://query2.finance.yahoo.com/v1/finance/search?q={q}&newsCount=0&region=IN&lang=en-IN"
        headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
        response = requests.get(url, headers=headers, timeout=5)
        data = response.json()
        
        quotes = data.get("quotes", [])
        results = []
        for quote in quotes:
            symbol = quote.get("symbol", "")
            name = quote.get("shortname") or quote.get("longname") or symbol
            exch = quote.get("exchange", "")
            
            # Identify Indian stocks for prioritization
            is_indian = ".NS" in symbol or ".BO" in symbol or exch in ["NSE", "BSE"]
            
            results.append({
                "symbol": symbol,
                "name": name,
                "exchange": exch,
                "type": quote.get("quoteType", "EQUITY"),
                "is_indian": is_indian
            })
            
        # Sort: Indian stocks first, then everything else
        # Also sort by whether the query matches the start of the symbol/name
        def rank(x):
            score = 0
            if x["is_indian"]: score += 100
            if x["symbol"].upper().startswith(q.upper()): score += 50
            if x["name"].upper().startswith(q.upper()): score += 30
            return score

        results.sort(key=rank, reverse=True)
        return results[:20]
    except Exception as e:
        return []

@router.get("/top-movers")
def top_movers():
    data = get_multiple_stocks(STOCKS)
    gainers = sorted(data, key=lambda x: x["change"], reverse=True)
    losers = sorted(data, key=lambda x: x["change"])
    return {
        "gainers": gainers[:4],
        "losers": losers[:4]
    }

@router.get("/most-traded")
def most_traded():
    result = []
    for s in STOCKS:
        try:
            data = yf.Ticker(s).history(period="1mo")
            if data.empty: continue
            volume = data["Volume"].sum()
            result.append({
                "symbol": s,
                "volume": int(volume)
            })
        except: continue
    sorted_data = sorted(result, key=lambda x: x["volume"], reverse=True)
    return sorted_data[:5]

@router.get("/signals/{symbol}")
def trading_signals(symbol: str):
    try:
        data = yf.Ticker(symbol).history(period="1mo")
        if data.empty: return {"error": "No data found"}
        rsi = calculate_rsi(data)
        macd, signal = calculate_macd(data)
        return {
            "symbol": symbol,
            "rsi": float(rsi),
            "rsi_signal": "overbought" if rsi > 70 else "oversold" if rsi < 30 else "neutral",
            "macd_signal": "bullish" if macd > signal else "bearish"
        }
    except Exception as e:
        return {"error": str(e)}

@router.get("/news")
def get_market_news():
    return [
        {"id": 1, "ticker": "RELIANCE", "title": "Reliance expanding green energy project", "time": "1h ago", "sentiment": "Positive"},
        {"id": 2, "ticker": "TCS", "title": "TCS wins $500M contract from Europe", "time": "3h ago", "sentiment": "Positive"},
        {"id": 3, "ticker": "NIFTY", "title": "Indices open flat amid volatility", "time": "5h ago", "sentiment": "Neutral"}
    ]

@router.get("/sectors")
def get_sector_trends():
    return [
        {"name": "IT", "gainers": 15, "losers": 2, "change": 2.45},
        {"name": "Banking", "gainers": 10, "losers": 8, "change": 0.35},
        {"name": "Energy", "gainers": 5, "losers": 1, "change": 1.20}
    ]
