export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  const mockData = {
    current_price: {
      symbol: "GBP/JPY",
      price: 199.8990,
      change: -0.0234,
      change_percent: -0.01,
      bid: 199.8950,
      ask: 199.9030,
      spread: 0.0080,
      timestamp: new Date().toISOString()
    },
    technical_analysis: {
      overall_sentiment: "BEARISH",
      confidence: 1.00,
      strength: 0.59,
      signals: [
        {name: "RSI", signal: "SELL", strength: 1.00, confidence: 0.70, description: "RSI overbought at 84.59"},
        {name: "Stochastic", signal: "SELL", strength: 0.88, confidence: 0.65, description: "Stochastic overbought (%K: 88.8, %D: 85.2)"},
        {name: "ADX", signal: "SELL", strength: 0.73, confidence: 0.75, description: "Strong downtrend (ADX: 36.3)"},
        {name: "Williams %R", signal: "SELL", strength: 0.88, confidence: 0.60, description: "Williams %R overbought at -11.2"}
      ],
      key_indicators: {
        adx: 36.26,
        atr: 0.064400,
        bollinger_position: 81.980000,
        macd: 0.039327,
        macd_signal: 0.024249,
        rsi_14: 84.59
      }
    },
    fundamental_analysis: {
      overall_bias: "NEUTRAL",
      confidence: 0.11,
      uk_economic_momentum: -0.012,
      japan_economic_momentum: 0.014,
      rate_differential: 3.50,
      boe_policy: "VERY_DOVISH",
      boj_policy: "NEUTRAL",
      carry_trade_attractiveness: 0.875
    },
    ml_prediction: {
      direction: "HOLD",
      confidence: 1.00,
      target_time: new Date(new Date().setHours(6, 0, 0, 0)).toISOString(),
      model_performance: {
        gradient_boosting: 0.961,
        random_forest: 0.966,
        svm: 0.966
      },
      top_features: ["price_max_50", "price_range_50", "ema_50", "sma_50", "ema_10"]
    },
    performance: {
      accuracy: 0.714,
      total_predictions: 7,
      correct_predictions: 5,
      total_profit: 0.41
    }
  };
  
  res.status(200).json({
    success: true,
    data: mockData,
    timestamp: new Date().toISOString()
  });
}

