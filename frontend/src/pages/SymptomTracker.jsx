import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

// Sample symptoms data - in a real app, this would come from your backend
const commonSymptoms = [
  'Fever',
  'Cough',
  'Headache',
  'Fatigue',
  'Nausea',
  'Dizziness',
  'Sore throat',
  'Shortness of breath',
  'Muscle pain',
  'Loss of taste or smell',
];

export default function SymptomTracker() {
  const [symptoms, setSymptoms] = useState([{ name: '', severity: 3 }]);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [symptomHistory, setSymptomHistory] = useState([]);

  // Load symptom history on component mount
  useEffect(() => {
    const fetchSymptomHistory = async () => {
      try {
        const { data } = await axios.get('/symptoms/history');
        setSymptomHistory(data);
      } catch (error) {
        toast.error('Failed to load symptom history');
        console.error('Error fetching symptom history:', error);
      }
    };

    fetchSymptomHistory();
  }, []);

  const addSymptom = () => {
    setSymptoms([...symptoms, { name: '', severity: 3 }]);
  };

  const removeSymptom = (index) => {
    const newSymptoms = [...symptoms];
    newSymptoms.splice(index, 1);
    setSymptoms(newSymptoms);
  };

  const handleSymptomChange = (index, field, value) => {
    const newSymptoms = [...symptoms];
    newSymptoms[index][field] = value;
    setSymptoms(newSymptoms);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Filter out empty symptoms
      const validSymptoms = symptoms.filter(s => s.name.trim() !== '');
      
      if (validSymptoms.length === 0) {
        toast.error('Please add at least one symptom');
        return;
      }

      const { data } = await axios.post('/symptoms', { 
        symptoms: validSymptoms,
        notes: notes.trim()
      });

      // Update the symptom history
      setSymptomHistory([data, ...symptomHistory]);
      
      // Reset the form
      setSymptoms([{ name: '', severity: 3 }]);
      setNotes('');
      
      toast.success('Symptoms logged successfully!');
    } catch (error) {
      const message =
        error.response && error.response.data.message
          ? error.response.data.message
          : 'Failed to log symptoms';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getSeverityColor = (severity) => {
    if (severity <= 3) return 'bg-green-500';
    if (severity <= 7) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-8">
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Symptom Tracker</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {symptoms.map((symptom, index) => (
              <div key={index} className="flex flex-col md:flex-row gap-4 items-start md:items-end">
                <div className="flex-1 w-full">
                  <label htmlFor={`symptom-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                    Symptom {index + 1}
                  </label>
                  <input
                    type="text"
                    id={`symptom-${index}`}
                    list="common-symptoms"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                    value={symptom.name}
                    onChange={(e) => handleSymptomChange(index, 'name', e.target.value)}
                    placeholder="Enter symptom"
                    required
                  />
                  <datalist id="common-symptoms">
                    {commonSymptoms.map((symptom, i) => (
                      <option key={i} value={symptom} />
                    ))}
                  </datalist>
                </div>
                
                <div className="w-full md:w-64">
                  <label htmlFor={`severity-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                    Severity: {symptom.severity}/10
                  </label>
                  <input
                    type="range"
                    id={`severity-${index}`}
                    min="1"
                    max="10"
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    value={symptom.severity}
                    onChange={(e) => handleSymptomChange(index, 'severity', parseInt(e.target.value))}
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Mild</span>
                    <span>Severe</span>
                  </div>
                </div>
                
                {symptoms.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSymptom(index)}
                    className="px-3 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            
            <div className="flex justify-between items-center mt-2">
              <button
                type="button"
                onClick={addSymptom}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <svg className="-ml-0.5 mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add Another Symptom
              </button>
            </div>
          </div>
          
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
              Additional Notes
            </label>
            <textarea
              id="notes"
              rows={3}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              placeholder="Any additional information about your symptoms..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Logging Symptoms...' : 'Log Symptoms'}
            </button>
          </div>
        </form>
      </div>
      
      {/* Symptom History */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Symptom History</h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">Your recent symptom logs</p>
        </div>
        
        <div className="bg-white shadow overflow-hidden sm:rounded-b-lg">
          {symptomHistory.length === 0 ? (
            <div className="text-center py-12">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No symptoms logged yet</h3>
              <p className="mt-1 text-sm text-gray-500">Start by adding your symptoms above.</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {symptomHistory.map((log, index) => (
                <li key={index} className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-indigo-600 truncate">
                      {new Date(log.createdAt).toLocaleDateString()}
                    </p>
                    <div className="ml-2 flex-shrink-0 flex">
                      <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {log.symptoms.length} {log.symptoms.length === 1 ? 'symptom' : 'symptoms'}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        {log.symptoms.map((s, i) => (
                          <span key={i} className="mr-2 flex items-center">
                            <span className={`h-2 w-2 rounded-full ${getSeverityColor(s.severity)} mr-1`}></span>
                            {s.name} ({s.severity}/10){i < log.symptoms.length - 1 ? ',' : ''}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                  {log.notes && (
                    <div className="mt-2">
                      <p className="text-sm text-gray-500">
                        <span className="font-medium">Notes:</span> {log.notes}
                      </p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
