const Medication = require('../models/Medication');
const asyncHandler = require('express-async-handler');

// @desc    Add new medication
// @route   POST /api/medications
// @access  Private
const addMedication = asyncHandler(async (req, res) => {
  const { name, dosage, frequency, time, endDate, notes } = req.body;

  const medication = await Medication.create({
    userId: req.user._id,
    name,
    dosage,
    frequency,
    time,
    endDate,
    notes
  });

  res.status(201).json(medication);
});

// @desc    Get user's medications
// @route   GET /api/medications
// @access  Private
const getMedications = asyncHandler(async (req, res) => {
  const medications = await Medication.find({ userId: req.user._id });
  res.json(medications);
});

// @desc    Update medication
// @route   PUT /api/medications/:id
// @access  Private
const updateMedication = asyncHandler(async (req, res) => {
  const medication = await Medication.findById(req.params.id);

  if (!medication) {
    res.status(404);
    throw new Error('Medication not found');
  }

  if (medication.userId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const updatedMedication = await Medication.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedMedication);
});

// @desc    Delete medication
// @route   DELETE /api/medications/:id
// @access  Private
const deleteMedication = asyncHandler(async (req, res) => {
  const medication = await Medication.findById(req.params.id);

  if (!medication) {
    res.status(404);
    throw new Error('Medication not found');
  }

  if (medication.userId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await medication.remove();
  res.json({ message: 'Medication removed' });
});

module.exports = {
  addMedication,
  getMedications,
  updateMedication,
  deleteMedication
};
