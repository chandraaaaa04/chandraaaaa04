const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// GET all pest alerts
router.get('/', async (req, res) => {
  try {
    const { status, location } = req.query;
    let query = `
      SELECT pa.*, u.name as reporter_name 
      FROM pest_alerts pa 
      LEFT JOIN users u ON pa.reported_by = u.id
      WHERE 1=1
    `;
    const params = [];
    
    if (status) {
      params.push(status);
      query += ` AND pa.status = $${params.length}`;
    }
    
    if (location) {
      params.push(`%${location}%`);
      query += ` AND pa.location ILIKE $${params.length}`;
    }
    
    query += ' ORDER BY pa.created_at DESC';
    
    const result = await pool.query(query, params);
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    console.error('Error fetching pest alerts:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching pest alerts',
      error: error.message
    });
  }
});

// GET single pest alert by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT pa.*, u.name as reporter_name 
       FROM pest_alerts pa 
       LEFT JOIN users u ON pa.reported_by = u.id
       WHERE pa.id = $1`,
      [id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pest alert not found'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error fetching pest alert:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching pest alert',
      error: error.message
    });
  }
});

// CREATE new pest alert
router.post('/', async (req, res) => {
  try {
    const { pest_name, location, description, severity, reported_by } = req.body;
    
    if (!pest_name || !location) {
      return res.status(400).json({
        success: false,
        message: 'Pest name and location are required'
      });
    }
    
    const result = await pool.query(
      `INSERT INTO pest_alerts (pest_name, location, description, severity, reported_by)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [pest_name, location, description, severity || 'medium', reported_by || null]
    );
    
    res.status(201).json({
      success: true,
      message: 'Pest alert created successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error creating pest alert:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating pest alert',
      error: error.message
    });
  }
});

// UPDATE pest alert
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { pest_name, location, description, severity, status } = req.body;
    
    const result = await pool.query(
      `UPDATE pest_alerts 
       SET pest_name = COALESCE($1, pest_name),
           location = COALESCE($2, location),
           description = COALESCE($3, description),
           severity = COALESCE($4, severity),
           status = COALESCE($5, status)
       WHERE id = $6
       RETURNING *`,
      [pest_name, location, description, severity, status, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pest alert not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Pest alert updated successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error updating pest alert:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating pest alert',
      error: error.message
    });
  }
});

// DELETE pest alert
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'DELETE FROM pest_alerts WHERE id = $1 RETURNING *',
      [id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pest alert not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Pest alert deleted successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error deleting pest alert:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting pest alert',
      error: error.message
    });
  }
});

// GET statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total_alerts,
        COUNT(*) FILTER (WHERE status = 'active') as active_alerts,
        COUNT(*) FILTER (WHERE status = 'resolved') as resolved_alerts,
        COUNT(*) FILTER (WHERE severity = 'high') as high_severity,
        COUNT(*) FILTER (WHERE severity = 'medium') as medium_severity,
        COUNT(*) FILTER (WHERE severity = 'low') as low_severity
      FROM pest_alerts
    `);
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
});

module.exports = router;
