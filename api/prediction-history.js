export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  const predictions = [];
  const currentTime = new Date();
  const directions = ['BUY', 'SELL', 'HOLD'];
  
  for (let i = 0; i < 7; i++) {
    const predictionTime = new Date(currentTime.getTime() - (i + 1) * 24 * 60 * 60 * 1000);
    const targetTime = new Date(predictionTime.getTime() + 24 * 60 * 60 * 1000);
    
    const predictedDirection = directions[Math.floor(Math.random() * directions.length)];
    const actualDirection = directions[Math.floor(Math.random() * directions.length)];
    const isCorrect = predictedDirection === actualDirection;
    
    predictions.push({
      id: i + 1,
      timestamp: predictionTime.toISOString(),
      target_timestamp: targetTime.toISOString(),
      predicted_direction: predictedDirection,
      actual_direction: actualDirection,
      confidence: Math.round((Math.random() * 0.4 + 0.6) * 100) / 100,
      is_correct: isCorrect,
      profit_loss: isCorrect ? 
        Math.round((Math.random() * 0.5 + 0.1) * 1000) / 1000 : 
        Math.round((Math.random() * -0.4 - 0.1) * 1000) / 1000
    });
  }
  
  res.status(200).json({
    success: true,
    data: predictions,
    timestamp: new Date().toISOString()
  });
}

