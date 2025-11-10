require('dotenv').config();
const express = require('express');
const pool = require('./config/database');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Import routes
const pestAlertsRoutes = require('./routes/pestAlerts');
const weatherRoutes = require('./routes/weather');
const fertilizerRoutes = require('./routes/fertilizer');
const usersRoutes = require('./routes/users');

// API Routes
app.use('/api/pest-alerts', pestAlertsRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/fertilizer', fertilizerRoutes);
app.use('/api/users', usersRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'TaniPintar API Server',
    version: '1.0.0',
    endpoints: {
      pestAlerts: '/api/pest-alerts',
      weather: '/api/weather',
      fertilizer: '/api/fertilizer',
      users: '/api/users'
    }
  });
});

// Health check endpoint
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({
      status: 'healthy',
      database: 'connected',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      database: 'disconnected',
      error: error.message
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: err.message
  });
});

// Start server
app.listen(port, () => {
  console.log(`
╔═══════════════════════════════════════╗
║   🌾 TaniPintar API Server 🌾        ║
╚═══════════════════════════════════════╝
  
✅ Server running on port ${port}
🌐 API URL: http://localhost:${port}
📚 Endpoints:
   - GET  /api/pest-alerts
   - GET  /api/weather
   - GET  /api/fertilizer
   - GET  /api/users
   - GET  /health
  `);
});
