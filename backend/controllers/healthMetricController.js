const HealthMetric = require('../models/HealthMetric');

// @desc    Get today's health metrics
// @route   GET /api/health-metrics/today
// @access  Private
exports.getTodaysMetrics = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const metrics = await HealthMetric.findOne({
      userId: req.user._id,
      date: {
        $gte: today,
        $lt: tomorrow
      }
    });

    if (metrics) {
      res.json(metrics);
    } else {
      // Return default values if no metrics found for today
      res.json({
        userId: req.user._id,
        date: today,
        steps: 0,
        heartRate: 0,
        waterIntake: 0,
        sleepHours: 0,
        calories: 0,
        weight: 0
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update health metrics
// @route   PUT /api/health-metrics
// @access  Private
exports.updateHealthMetrics = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const { steps, heartRate, waterIntake, sleepHours, calories, weight } = req.body;

    const updateData = {};
    if (steps !== undefined) updateData.steps = steps;
    if (heartRate !== undefined) updateData.heartRate = heartRate;
    if (waterIntake !== undefined) updateData.waterIntake = waterIntake;
    if (sleepHours !== undefined) updateData.sleepHours = sleepHours;
    if (calories !== undefined) updateData.calories = calories;
    if (weight !== undefined) updateData.weight = weight;

    const metrics = await HealthMetric.findOneAndUpdate(
      {
        userId: req.user._id,
        date: {
          $gte: today,
          $lt: tomorrow
        }
      },
      {
        $set: updateData,
        $setOnInsert: { date: today, userId: req.user._id }
      },
      {
        new: true,
        upsert: true
      }
    );

    res.json(metrics);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get health metrics history
// @route   GET /api/health-metrics/history
// @access  Private
exports.getHealthMetricsHistory = async (req, res, next) => {
  try {
    const { days = 7 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    const metrics = await HealthMetric.find({
      userId: req.user._id,
      date: { $gte: startDate }
    }).sort({ date: -1 });

    res.json(metrics);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};
