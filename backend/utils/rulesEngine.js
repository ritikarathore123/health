// Symptom analysis rules
const symptomRules = [
  {
    condition: (s) => s.name.toLowerCase().includes('fever'),
    getSuggestion: (s) => 
      s.severity > 7 
        ? 'High fever detected. Consider taking fever-reducing medication and consult a doctor if it persists.'
        : 'Mild fever detected. Stay hydrated and get plenty of rest.'
  },
  {
    condition: (s) => s.name.toLowerCase().includes('cough'),
    getSuggestion: () => 'Try drinking warm liquids and using a humidifier to soothe throat irritation.'
  },
  {
    condition: (s) => s.name.toLowerCase().includes('headache'),
    getSuggestion: (s) => 
      `For ${s.severity > 7 ? 'severe' : 'mild'} headaches, ensure proper hydration and rest in a quiet, dark room.`
  },
  {
    condition: (s) => s.name.toLowerCase().includes('fatigue'),
    getSuggestion: () => 'Consider getting more rest and maintaining a regular sleep schedule.'
  },
  {
    condition: (s) => s.name.toLowerCase().includes('nausea'),
    getSuggestion: () => 'Try eating small, bland meals and staying hydrated with clear fluids.'
  },
  {
    condition: (s) => s.duration?.value > 3 && s.duration?.unit === 'days',
    getSuggestion: () => 'Persistent symptoms lasting more than 3 days should be evaluated by a healthcare professional.'
  }
];

// Analyze symptoms and generate suggestions
const analyzeSymptoms = (symptoms) => {
  const suggestions = new Set();
  
  symptoms.forEach(symptom => {
    // Apply all matching rules
    symptomRules.forEach(rule => {
      if (rule.condition(symptom)) {
        suggestions.add(rule.getSuggestion(symptom));
      }
    });
    
    // Add general severity-based suggestions
    if (symptom.severity > 8) {
      suggestions.add(`Severe ${symptom.name} detected. Consider seeking medical attention.`);
    }
  });
  
  return Array.from(suggestions);
};

// Export for CommonJS
module.exports = {
  analyzeSymptoms
};
