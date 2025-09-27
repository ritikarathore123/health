const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { 
  logSymptoms, 
  getSymptomHistory, 
  getRecentSymptoms 
} = require('../controllers/symptomController');

const router = express.Router();

// Apply auth middleware to all routes
router.use(protect);

// Log new symptoms
router.post('/', logSymptoms);

// Get paginated history
router.get('/history', getSymptomHistory);

// Get recent symptoms (for quick add)
router.get('/recent', getRecentSymptoms);

module.exports = router;
