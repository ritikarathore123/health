import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

const HealthCard = ({ icon, title, value, unit, color, onClick }) => (
  <div
    className={`bg-white p-6 rounded-xl shadow-md cursor-pointer transition-transform hover:scale-105 ${color} hover:bg-opacity-10`}
    onClick={onClick}
  >
    <div className="flex items-center justify-between">
      <div className="p-3 rounded-full bg-opacity-20 bg-white">
        {icon}
      </div>
      <div className="text-right">
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-sm text-gray-500">{unit}</p>
      </div>
    </div>
    <h3 className="mt-4 text-lg font-medium">{title}</h3>
  </div>
);

const HealthDashboard = () => {
  const [metrics, setMetrics] = useState({
    steps: 0,
    heartRate: { value: 0, unit: 'bpm' },
    waterIntake: { value: 0, unit: 'ml' },
    sleep: { duration: { hours: 0, minutes: 0 }, quality: 3 },
    calories: { consumed: 0, burned: 0, unit: 'kcal' },
    weight: { value: 0, unit: 'kg' },
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTodaysMetrics = async () => {
      try {
        const { data } = await axios.get('/api/health-metrics/today');
        setMetrics(data);
      } catch (error) {
        toast.error('Failed to fetch health metrics');
        console.error('Error fetching health metrics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTodaysMetrics();
  }, []);

  const handleCardClick = (metricType) => {
    navigate(`/health/${metricType}`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Health Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <HealthCard
          icon={<div className="text-2xl text-blue-500">🚶</div>}
          title="Steps"
          value={metrics.steps.toLocaleString()}
          unit="steps"
          color="bg-blue-50"
          onClick={() => handleCardClick('steps')}
        />

        <HealthCard
          icon={<div className="text-2xl text-red-500">❤️</div>}
          title="Heart Rate"
          value={metrics.heartRate.value || '--'}
          unit={metrics.heartRate.unit}
          color="bg-red-50"
          onClick={() => handleCardClick('heartRate')}
        />

        <HealthCard
          icon={<div className="text-2xl text-cyan-500">💧</div>}
          title="Water Intake"
          value={metrics.waterIntake.value}
          unit={metrics.waterIntake.unit}
          color="bg-cyan-50"
          onClick={() => handleCardClick('waterIntake')}
        />

        <HealthCard
          icon={<div className="text-2xl text-purple-500">😴</div>}
          title="Sleep"
          value={`${metrics.sleep.duration.hours}h ${metrics.sleep.duration.minutes}m`}
          unit={`Quality: ${'★'.repeat(metrics.sleep.quality)}${'☆'.repeat(5 - metrics.sleep.quality)}`}
          color="bg-purple-50"
          onClick={() => handleCardClick('sleep')}
        />

        <HealthCard
          icon={<div className="text-2xl text-orange-500">🔥</div>}
          title="Calories"
          value={`${metrics.calories.burned}`}
          unit={`Burned • ${metrics.calories.consumed} consumed`}
          color="bg-orange-50"
          onClick={() => handleCardClick('calories')}
        />

        <HealthCard
          icon={<div className="text-2xl text-gray-600">⚖️</div>}
          title="Weight"
          value={metrics.weight.value || '--'}
          unit={metrics.weight.unit}
          color="bg-gray-50"
          onClick={() => handleCardClick('weight')}
        />
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Today's Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-gray-700 mb-2">Activity</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Steps</span>
                <span className="font-medium">{metrics.steps.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Distance</span>
                <span className="font-medium">{(metrics.steps * 0.0008).toFixed(2)} km</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Active Minutes</span>
                <span className="font-medium">45 min</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-700 mb-2">Health</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Resting Heart Rate</span>
                <span className="font-medium">{metrics.heartRate.value || '--'} bpm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Sleep</span>
                <span className="font-medium">
                  {metrics.sleep.duration.hours}h {metrics.sleep.duration.minutes}m
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Water Intake</span>
                <span className="font-medium">{metrics.waterIntake.value} ml</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthDashboard;
