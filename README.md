# AIQuant: Premium AI-Powered Trading Intelligence

AIQuant is a high-fidelity share market discovery and intelligence platform that bridges the gap between raw market data and actionable trading insights. It combines a professional trading terminal feel with advanced technical analytics and a robust, modular backend.

## 🛠️ Project Structure
```text
├── backend/
│   ├── routes/          # Modular API endpoints (market, ai, auth)
│   ├── services/        # Business logic (yfinance integration, indicators)
│   ├── models/          # Pydantic data schemas
│   └── main.py          # FastAPI entry point
├── frontend/
│   ├── src/
│   │   ├── pages/       # Trading Terminal & Dashboard
│   │   ├── components/  # Premium UI components (GlobalSearch, Sparklines)
│   │   └── lib/         # Shared utilities (marketUtils, api)
└── data/                # ML Models & Datasets (Planned)
```

## ✅ What's Done So Far

### 1. Modular Service-Oriented Backend
- Refactored the Fast API backend into a scalable architecture with dedicated services for market data, technical indicators, and AI logic.
- Decoupled business logic from routes to ensure high maintainability and easier testing.

### 2. Real-Time Market Integration
- Replaced all mock data with live feeds from `yfinance`, covering:
    - **Global Indices**: Nifty 50, Sensex, Bank Nifty.
    - **Discovery Hub**: Top Gainers, Losers, and Volume Shockers.
    - **Sector Trends**: Real-time heatmaps for IT, Banking, Energy, etc.

### 3. Discovery Terminal 2.0
- **UI/UX**: A Groww-inspired trading interface with glassmorphism, 30-second heartbeat auto-refresh, and professional typography.
- **Technical Signals**: Automated Bullish/Bearish signal detection using RSI and MACD indicators displayed directly in the terminal.

### 4. Global Search & Autocomplete
- **Real-Time Proxy**: Implemented a proxy to the Yahoo Finance search API, enabling discovery of **ALL tradable stocks** globally.
- **Market Prioritization**: Custom ranking algorithm that prioritizes Indian markets (NSE/BSE) for relevant queries.
- **Category Filtering**: Integrated tabs for "All", "Stocks", and "ETF" for a refined search experience.

### 5. Resilient Dynamic Branding
- **Google API Integration**: Automated company logo fetching via Google's High-Res Favicon API.
- **Robust Fallbacks**: Multi-stage fallback system (Icon -> Initial letter) to ensure consistent UI even when external assets fail.

---

## 🚀 Future Implementation Roadmap

### 🧠 Proprietary ML Model Integration
- Connecting specialized `.pkl` and `.joblib` models to the `ai_engine.py` service.
- High-confidence profit/loss probability predictions for any stock.

### 🔍 Explainable AI (SHAP) Insights
- Developing the `ShapInsightChart` to visually explain *why* the AI generated a signal.
- Identifying key factors (e.g., "Relative Strength Index" vs "MACD Crossover") influencing the score.

### 🧪 Trade Simulator (What-If)
- A "Sandbox" module to simulate different entry/exit scenarios.
- See how changing a trade parameter affects the AI's confidence score before execution.

### 📈 Portfolio & Behavioral Analytics
- Real-time tracking of personal holdings and risk exposure.
- **Behavioral Drift Detection**: Identifying when your trading style deviates from your established personality (e.g., "Impulse buying" vs "Calculated risk").

### 📊 Advanced Charting
- Integration of multi-timeframe sparklines.
- Full-screen interactive TradingView-style charts for deep technical analysis.

---

## ⚡ Quick Start

### Backend
1. `cd backend`
2. `pip install -r requirements.txt`
3. `uvicorn main:app --reload`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`
