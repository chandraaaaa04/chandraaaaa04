const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// GET all weather data
router.get('/', async (req, res) => {
  try {
    const { location, limit = 10 } = req.query;
    let query = 'SELECT * FROM weather_data WHERE 1=1';
    const params = [];
    
    if (location) {
      params.push(`%${location}%`);
      query += ` AND location ILIKE $${params.length}`;
    }
    
    query += ' ORDER BY recorded_at DESC';
    
    if (limit) {
      params.push(limit);
      query += ` LIMIT $${params.length}`;
    }
    
    const result = await pool.query(query, params);
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    console.error('Error fetching weather data:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching weather data',
      error: error.message
    });
  }
});

// GET latest weather by location
router.get('/latest/:location', async (req, res) => {
  try {
    const { location } = req.params;
    const result = await pool.query(
      `SELECT * FROM weather_data 
       WHERE location ILIKE $1 
       ORDER BY recorded_at DESC 
       LIMIT 1`,
      [`%${location}%`]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Weather data not found for this location'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error fetching weather data:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching weather data',
      error: error.message
    });
  }
});

// CREATE new weather data
router.post('/', async (req, res) => {
  try {
    const { location, temperature, humidity, weather_condition, wind_speed, rainfall } = req.body;
    
    if (!location) {
      return res.status(400).json({
        success: false,
        message: 'Location is required'
      });
    }
    
    const result = await pool.query(
      `INSERT INTO weather_data (location, temperature, humidity, weather_condition, wind_speed, rainfall)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [location, temperature, humidity, weather_condition, wind_speed, rainfall]
    );
    
    res.status(201).json({
      success: true,
      message: 'Weather data saved successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error saving weather data:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving weather data',
      error: error.message
    });
  }
});

// GET weather statistics by location
router.get('/stats/:location', async (req, res) => {
  try {
    const { location } = req.params;
    const { days = 7 } = req.query;
    
    const result = await pool.query(
      `SELECT 
        location,
        AVG(temperature) as avg_temperature,
        MAX(temperature) as max_temperature,
        MIN(temperature) as min_temperature,
        AVG(humidity) as avg_humidity,
        SUM(rainfall) as total_rainfall,
        COUNT(*) as data_points
       FROM weather_data 
       WHERE location ILIKE $1 
         AND recorded_at >= NOW() - INTERVAL '${parseInt(days)} days'
       GROUP BY location`,
      [`%${location}%`]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No weather data found for this location'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error fetching weather statistics:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching weather statistics',
      error: error.message
    });
  }
});

// DELETE old weather data (cleanup)
router.delete('/cleanup', async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const result = await pool.query(
      `DELETE FROM weather_data 
       WHERE recorded_at < NOW() - INTERVAL '${parseInt(days)} days'
       RETURNING *`
    );
    
    res.json({
      success: true,
      message: `Deleted ${result.rows.length} old weather records`,
      count: result.rows.length
    });
  } catch (error) {
    console.error('Error cleaning up weather data:', error);
    res.status(500).json({
      success: false,
      message: 'Error cleaning up weather data',
      error: error.message
    });
  }
});

module.exports = router;
