import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

const HealthMetricForm = () => {
  const { metricType } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    value: '',
    unit: '',
    hours: '',
    minutes: '',
    quality: 3,
    consumed: '',
    burned: ''
  });
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchTodaysMetrics = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/health-metrics/today');
        
        switch (metricType) {
          case 'steps':
            setFormData(prev => ({ ...prev, value: data.steps || '' }));
            break;
          case 'heart-rate':
            setFormData(prev => ({
              ...prev,
              value: data.heartRate?.value || '',
              unit: data.heartRate?.unit || 'bpm'
            }));
            break;
          case 'water':
            setFormData(prev => ({
              ...prev,
              value: data.waterIntake?.value || '',
              unit: data.waterIntake?.unit || 'ml'
            }));
            break;
          case 'sleep':
            setFormData(prev => ({
              ...prev,
              hours: data.sleep?.duration?.hours || '',
              minutes: data.sleep?.duration?.minutes || '',
              quality: data.sleep?.quality || 3
            }));
            break;
          case 'calories':
            setFormData(prev => ({
              ...prev,
              consumed: data.calories?.consumed || '',
              burned: data.calories?.burned || '',
              unit: data.calories?.unit || 'kcal'
            }));
            break;
          case 'weight':
            setFormData(prev => ({
              ...prev,
              value: data.weight?.value || '',
              unit: data.weight?.unit || 'kg'
            }));
            break;
          default:
            break;
        }
      } catch (error) {
        toast.error('Failed to load health data');
        console.error('Error fetching health data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTodaysMetrics();
  }, [metricType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const updateData = {};
      
      switch (metricType) {
        case 'steps':
          updateData.steps = parseInt(formData.value) || 0;
          break;
        case 'heart-rate':
          updateData.heartRate = {
            value: parseInt(formData.value) || 0,
            unit: formData.unit
          };
          break;
        case 'water':
          updateData.waterIntake = {
            value: parseInt(formData.value) || 0,
            unit: formData.unit
          };
          break;
        case 'sleep':
          updateData.sleep = {
            duration: {
              hours: parseInt(formData.hours) || 0,
              minutes: parseInt(formData.minutes) || 0
            },
            quality: parseInt(formData.quality) || 3
          };
          break;
        case 'calories':
          updateData.calories = {
            consumed: parseInt(formData.consumed) || 0,
            burned: parseInt(formData.burned) || 0,
            unit: formData.unit
          };
          break;
        case 'weight':
          updateData.weight = {
            value: parseFloat(formData.value) || 0,
            unit: formData.unit
          };
          break;
        default:
          break;
      }

      await axios.put('/health-metrics', updateData);
      toast.success('Health data updated successfully');
      navigate('/health');
    } catch (error) {
      const message =
        error.response?.data?.message || 'Failed to update health data';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderForm = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      );
    }

    switch (metricType) {
      case 'steps':
        return (
          <div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="steps">
                Steps
              </label>
              <input
                type="number"
                id="steps"
                name="value"
                value={formData.value}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter number of steps"
                min="0"
              />
            </div>
          </div>
        );
      
      case 'heart-rate':
        return (
          <div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="heartRate">
                Heart Rate
              </label>
              <div className="flex">
                <input
                  type="number"
                  id="heartRate"
                  name="value"
                  value={formData.value}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded-l w-3/4 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  placeholder="Enter heart rate"
                  min="0"
                />
                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  className="shadow border rounded-r w-1/4 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                >
                  <option value="bpm">bpm</option>
                </select>
              </div>
            </div>
          </div>
        );
      
      case 'water':
        return (
          <div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="water">
                Water Intake
              </label>
              <div className="flex">
                <input
                  type="number"
                  id="water"
                  name="value"
                  value={formData.value}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded-l w-3/4 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  placeholder="Enter amount"
                  min="0"
                />
                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  className="shadow border rounded-r w-1/4 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                >
                  <option value="ml">ml</option>
                  <option value="oz">oz</option>
                  <option value="cups">cups</option>
                </select>
              </div>
            </div>
          </div>
        );
      
      case 'sleep':
        return (
          <div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="sleep-hours">
                  Hours
                </label>
                <input
                  type="number"
                  id="sleep-hours"
                  name="hours"
                  value={formData.hours}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  placeholder="Hours"
                  min="0"
                  max="24"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="sleep-minutes">
                  Minutes
                </label>
                <input
                  type="number"
                  id="sleep-minutes"
                  name="minutes"
                  value={formData.minutes}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  placeholder="Minutes"
                  min="0"
                  max="59"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Sleep Quality
              </label>
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`text-2xl ${star <= formData.quality ? 'text-yellow-500' : 'text-gray-300'}`}
                    onClick={() => setFormData(prev => ({ ...prev, quality: star }))}
                  >
                    ★
                  </button>
                ))}
                <span className="ml-2 text-sm text-gray-600">
                  {formData.quality} {formData.quality === 1 ? 'star' : 'stars'}
                </span>
              </div>
            </div>
          </div>
        );
      
      case 'calories':
        return (
          <div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="calories-consumed">
                Calories Consumed
              </label>
              <div className="flex">
                <input
                  type="number"
                  id="calories-consumed"
                  name="consumed"
                  value={formData.consumed}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded-l w-3/4 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  placeholder="Enter calories consumed"
                  min="0"
                />
                <span className="shadow border rounded-r w-1/4 py-2 px-3 text-gray-700 bg-gray-100">
                  kcal
                </span>
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="calories-burned">
                Calories Burned
              </label>
              <div className="flex">
                <input
                  type="number"
                  id="calories-burned"
                  name="burned"
                  value={formData.burned}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded-l w-3/4 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  placeholder="Enter calories burned"
                  min="0"
                />
                <span className="shadow border rounded-r w-1/4 py-2 px-3 text-gray-700 bg-gray-100">
                  kcal
                </span>
              </div>
            </div>
          </div>
        );
      
      case 'weight':
        return (
          <div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="weight">
                Weight
              </label>
              <div className="flex">
                <input
                  type="number"
                  id="weight"
                  name="value"
                  value={formData.value}
                  onChange={handleChange}
                  step="0.1"
                  className="shadow appearance-none border rounded-l w-3/4 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  placeholder="Enter weight"
                  min="0"
                />
                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  className="shadow border rounded-r w-1/4 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                >
                  <option value="kg">kg</option>
                  <option value="lbs">lbs</option>
                </select>
              </div>
            </div>
          </div>
        );
      
      default:
        return <div>Invalid metric type</div>;
    }
  };

  const getTitle = () => {
    switch (metricType) {
      case 'steps': return 'Update Steps';
      case 'heart-rate': return 'Update Heart Rate';
      case 'water': return 'Update Water Intake';
      case 'sleep': return 'Update Sleep';
      case 'calories': return 'Update Calories';
      case 'weight': return 'Update Weight';
      default: return 'Update Health Data';
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl my-8">
      <div className="p-8">
        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mb-1">
          Health Tracker
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">{getTitle()}</h2>
        
        <form onSubmit={handleSubmit}>
          {renderForm()}
          
          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              onClick={() => navigate('/health')}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HealthMetricForm;
