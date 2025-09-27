const SymptomLog = require('../models/SymptomLog');
const { analyzeSymptoms } = require('../utils/rulesEngine');

// Simple error handler
const handleError = (res, error) => {
  console.error('Error:', error);
  res.status(500).json({ message: 'Something went wrong', error: error.message });
};

// Log new symptoms
const logSymptoms = async (req, res) => {
  try {
    const { symptoms } = req.body;
    if (!symptoms?.length) {
      return res.status(400).json({ message: 'At least one symptom is required' });
    }
    
    const logData = {
      userId: req.user._id,
      symptoms: symptoms.map(s => ({
        name: s.name.trim(),
        severity: Math.min(10, Math.max(1, s.severity || 5)),
        duration: s.duration || { value: 1, unit: 'days' },
        notes: s.notes || ''
      })),
      suggestions: analyzeSymptoms(symptoms)
    };

    const log = await SymptomLog.create(logData);
    res.status(201).json(log);
  } catch (error) {
    handleError(res, error);
  }
};

// Get symptom history
const getSymptomHistory = async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;
    const skip = (page - 1) * limit;
    
    const [logs, total] = await Promise.all([
      SymptomLog.find({ userId: req.user._id })
        .sort({ date: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      SymptomLog.countDocuments({ userId: req.user._id })
    ]);

    res.json({
      data: logs,
      pagination: {
        total,
        page: Number(page),
        totalPages: Math.ceil(total / limit),
        limit: Number(limit)
      }
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get recent symptoms
const getRecentSymptoms = async (req, res) => {
  try {
    const symptoms = await SymptomLog.findRecentByUser(req.user._id);
    res.json(symptoms);
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = {
  logSymptoms,
  getSymptomHistory,
  getRecentSymptoms
};
