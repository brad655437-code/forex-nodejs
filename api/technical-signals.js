export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  const signalsData = {
    signals: [
      {
        name: "RSI",
        signal: "SELL",
        strength: 1.00,
        confidence: 0.70,
        description: "RSI overbought at 84.59",
        value: 84.59,
        threshold: 70
      },
      {
        name: "Stochastic",
        signal: "SELL", 
        strength: 0.88,
        confidence: 0.65,
        description: "Stochastic overbought (%K: 88.8, %D: 85.2)",
        value: 88.8,
        threshold: 80
      },
      {
        name: "ADX",
        signal: "SELL",
        strength: 0.73,
        confidence: 0.75,
        description: "Strong downtrend (ADX: 36.3)",
        value: 36.3,
        threshold: 25
      },
      {
        name: "Williams %R",
        signal: "SELL",
        strength: 0.88,
        confidence: 0.60,
        description: "Williams %R overbought at -11.2",
        value: -11.2,
        threshold: -20
      },
      {
        name: "MACD",
        signal: "BUY",
        strength: 0.45,
        confidence: 0.55,
        description: "MACD bullish crossover",
        value: 0.039327,
        threshold: 0
      }
    ],
    overall_sentiment: "BEARISH",
    confidence: 1.00,
    strength: 0.59,
    bullish_signals: 1,
    bearish_signals: 4,
    neutral_signals: 0
  };
  
  res.status(200).json({
    success: true,
    data: signalsData,
    timestamp: new Date().toISOString()
  });
}

