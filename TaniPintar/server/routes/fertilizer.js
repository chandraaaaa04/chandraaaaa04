const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// GET all fertilizer calculations
router.get('/', async (req, res) => {
  try {
    const { user_id, crop_type, limit = 20 } = req.query;
    let query = `
      SELECT fc.*, u.name as user_name, u.location
      FROM fertilizer_calculations fc
      LEFT JOIN users u ON fc.user_id = u.id
      WHERE 1=1
    `;
    const params = [];
    
    if (user_id) {
      params.push(user_id);
      query += ` AND fc.user_id = $${params.length}`;
    }
    
    if (crop_type) {
      params.push(`%${crop_type}%`);
      query += ` AND fc.crop_type ILIKE $${params.length}`;
    }
    
    query += ' ORDER BY fc.created_at DESC';
    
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
    console.error('Error fetching fertilizer calculations:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching fertilizer calculations',
      error: error.message
    });
  }
});

// GET single calculation by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT fc.*, u.name as user_name, u.location
       FROM fertilizer_calculations fc
       LEFT JOIN users u ON fc.user_id = u.id
       WHERE fc.id = $1`,
      [id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Calculation not found'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error fetching calculation:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching calculation',
      error: error.message
    });
  }
});

// CREATE new fertilizer calculation
router.post('/', async (req, res) => {
  try {
    const {
      user_id,
      land_area,
      crop_type,
      nitrogen_amount,
      phosphorus_amount,
      potassium_amount,
      total_cost,
      notes
    } = req.body;
    
    if (!land_area || !crop_type) {
      return res.status(400).json({
        success: false,
        message: 'Land area and crop type are required'
      });
    }
    
    const result = await pool.query(
      `INSERT INTO fertilizer_calculations 
       (user_id, land_area, crop_type, nitrogen_amount, phosphorus_amount, 
        potassium_amount, total_cost, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [
        user_id || null,
        land_area,
        crop_type,
        nitrogen_amount || 0,
        phosphorus_amount || 0,
        potassium_amount || 0,
        total_cost || 0,
        notes || null
      ]
    );
    
    res.status(201).json({
      success: true,
      message: 'Calculation saved successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error saving calculation:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving calculation',
      error: error.message
    });
  }
});

// UPDATE calculation
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      land_area,
      crop_type,
      nitrogen_amount,
      phosphorus_amount,
      potassium_amount,
      total_cost,
      notes
    } = req.body;
    
    const result = await pool.query(
      `UPDATE fertilizer_calculations 
       SET land_area = COALESCE($1, land_area),
           crop_type = COALESCE($2, crop_type),
           nitrogen_amount = COALESCE($3, nitrogen_amount),
           phosphorus_amount = COALESCE($4, phosphorus_amount),
           potassium_amount = COALESCE($5, potassium_amount),
           total_cost = COALESCE($6, total_cost),
           notes = COALESCE($7, notes)
       WHERE id = $8
       RETURNING *`,
      [land_area, crop_type, nitrogen_amount, phosphorus_amount, 
       potassium_amount, total_cost, notes, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Calculation not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Calculation updated successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error updating calculation:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating calculation',
      error: error.message
    });
  }
});

// DELETE calculation
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'DELETE FROM fertilizer_calculations WHERE id = $1 RETURNING *',
      [id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Calculation not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Calculation deleted successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error deleting calculation:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting calculation',
      error: error.message
    });
  }
});

// GET statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total_calculations,
        SUM(land_area) as total_land_area,
        SUM(total_cost) as total_cost,
        AVG(land_area) as avg_land_area,
        COUNT(DISTINCT crop_type) as crop_types_count,
        COUNT(DISTINCT user_id) as users_count
      FROM fertilizer_calculations
    `);
    
    const cropStats = await pool.query(`
      SELECT 
        crop_type,
        COUNT(*) as count,
        SUM(land_area) as total_area,
        AVG(total_cost) as avg_cost
      FROM fertilizer_calculations
      GROUP BY crop_type
      ORDER BY count DESC
    `);
    
    res.json({
      success: true,
      data: {
        summary: result.rows[0],
        by_crop: cropStats.rows
      }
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
