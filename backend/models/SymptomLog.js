const mongoose = require('mongoose');

const symptomLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now, required: true },
  
  // Simplified symptom entry
  symptoms: [{
    name: { type: String, required: true, trim: true },
    severity: { type: Number, min: 1, max: 10, required: true },
    duration: { 
      value: { type: Number, default: 1 },
      unit: { type: String, enum: ['hours', 'days', 'weeks', 'months'], default: 'days' }
    },
    notes: { type: String, default: '' }
  }],
  
  // Store AI suggestions
  suggestions: [{ type: String }],
  
  // Track if user has reviewed the suggestions
  reviewed: { type: Boolean, default: false }
  
}, { 
  timestamps: true,
  // Add index for faster queries
  index: [
    { userId: 1, date: -1 },
    { 'symptoms.name': 'text' }
  ]
});

// Add a method to get recent symptoms for a user
symptomLogSchema.statics.findRecentByUser = function(userId, limit = 10) {
  return this.find({ userId })
    .sort({ date: -1 })
    .limit(limit)
    .lean();
};

module.exports = mongoose.model('SymptomLog', symptomLogSchema);
