import yfinance as yf

def get_stock_data(symbol: str):
    stock = yf.Ticker(symbol)
    data = stock.history(period="1d", interval="1m")
    return data

def get_multiple_stocks(symbols: list):
    result = []

    for s in symbols:
        try:
            # Note: Ticker(s).history(period="1d") returns the most recent bar
            data = yf.Ticker(s).history(period="2d")
            if data.empty:
                continue
                
            open_price = data["Open"].iloc[0]
            close_price = data["Close"].iloc[-1]

            change = (close_price - open_price) / open_price

            result.append({
                "symbol": s,
                "price": float(close_price),
                "change": float(change * 100) # Percentage change
            })
        except Exception as e:
            print(f"Error fetching {s}: {e}")
            continue

    return result
