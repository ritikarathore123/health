const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { 
  getTodaysMetrics, 
  updateHealthMetrics, 
  getHealthMetricsHistory 
} = require('../controllers/healthMetricController');

const router = express.Router();

router
  .route('/today')
  .get(protect, getTodaysMetrics);

router
  .route('/')
  .put(protect, updateHealthMetrics);

router
  .route('/history')
  .get(protect, getHealthMetricsHistory);

module.exports = router;
