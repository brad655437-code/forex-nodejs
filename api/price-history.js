export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  // Generate 24 hours of mock price data
  const priceHistory = [];
  const basePrice = 199.8990;
  const currentTime = new Date();
  
  for (let i = 0; i < 24; i++) {
    const timePoint = new Date(currentTime.getTime() - (24 - i) * 60 * 60 * 1000);
    const priceVariation = (Math.random() - 0.5) * 1.0;
    const price = basePrice + priceVariation;
    
    priceHistory.push({
      timestamp: timePoint.toISOString(),
      price: Math.round(price * 10000) / 10000,
      volume: Math.floor(Math.random() * 4000) + 1000
    });
  }
  
  res.status(200).json({
    success: true,
    data: priceHistory,
    timestamp: new Date().toISOString()
  });
}

