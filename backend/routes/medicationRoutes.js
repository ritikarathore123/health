const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  addMedication,
  getMedications,
  updateMedication,
  deleteMedication
} = require('../controllers/medicationController');

router.route('/')
  .post(protect, addMedication)
  .get(protect, getMedications);

router.route('/:id')
  .put(protect, updateMedication)
  .delete(protect, deleteMedication);

module.exports = router;
