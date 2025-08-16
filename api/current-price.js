export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  res.status(200).json({
    success: true,
    data: {
      symbol: "GBP/JPY",
      price: 199.8990,
      change: -0.0234,
      change_percent: -0.01,
      bid: 199.8950,
      ask: 199.9030,
      spread: 0.0080,
      timestamp: new Date().toISOString()
    },
    timestamp: new Date().toISOString()
  });
}

