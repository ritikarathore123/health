const mongoose = require('mongoose');

const healthMetricSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
      required: true,
    },
    steps: {
      type: Number,
      min: 0,
      default: 0,
    },
    heartRate: {
      type: Number,
      min: 30,
      max: 200,
      default: 0,
    },
    waterIntake: {
      type: Number,
      min: 0,
      default: 0,
    },
    sleepHours: {
      type: Number,
      min: 0,
      max: 24,
      default: 0,
      quality: {
        type: Number,
        min: 1,
        max: 5,
      },
    },
    calories: {
      consumed: {
        type: Number,
        min: 0,
        default: 0,
      },
      burned: {
        type: Number,
        min: 0,
        default: 0,
      },
      unit: {
        type: String,
        default: 'kcal',
      },
    },
    weight: {
      type: Number,
      min: 0,
      default: 0,
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Create a compound index to ensure only one document per user per day
healthMetricSchema.index({ userId: 1, date: { $dateToString: { format: '%Y-%m-%d', date: '$date' } } }, { unique: true });

module.exports = mongoose.model('HealthMetric', healthMetricSchema);
