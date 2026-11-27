export const testCategories = ['All Tests', 'Blood Tests', 'Diabetes', 'Thyroid', 'Health Packages'];

export const tests = [
  { id: 1, name: 'Complete Blood Count (CBC)', category: 'Blood Tests', description: 'A broad overview of blood cells and general health.', sample: 'Blood', reportTime: 'Same day*', price: '₹350', popular: true },
  { id: 2, name: 'Blood Sugar (Fasting)', category: 'Diabetes', description: 'Measures blood glucose after fasting.', sample: 'Blood', reportTime: 'Same day*', price: '₹100', popular: true },
  { id: 3, name: 'HbA1c', category: 'Diabetes', description: 'Provides an overview of average blood sugar levels.', sample: 'Blood', reportTime: 'Same day*', price: '₹400', popular: true },
  { id: 4, name: 'Thyroid Profile (T3, T4, TSH)', category: 'Thyroid', description: 'Evaluates key thyroid hormone levels.', sample: 'Blood', reportTime: '24 hours*', price: '₹500', popular: true },
  { id: 5, name: 'Liver Function Test (LFT)', category: 'Blood Tests', description: 'Measures enzymes and proteins related to liver health.', sample: 'Blood', reportTime: '24 hours*', price: '₹600', popular: false },
  { id: 6, name: 'Kidney Function Test (KFT)', category: 'Blood Tests', description: 'Assesses markers associated with kidney function.', sample: 'Blood', reportTime: '24 hours*', price: '₹600', popular: false },
  { id: 7, name: 'Lipid Profile', category: 'Blood Tests', description: 'Measures cholesterol and triglyceride levels.', sample: 'Blood', reportTime: 'Same day*', price: '₹550', popular: true },
  { id: 8, name: 'Vitamin D', category: 'Blood Tests', description: 'Measures vitamin D levels in the blood.', sample: 'Blood', reportTime: '24–48 hours*', price: '₹900', popular: false },
  { id: 9, name: 'Urine Routine', category: 'Blood Tests', description: 'Routine examination of a urine sample.', sample: 'Urine', reportTime: 'Same day*', price: '₹150', popular: false },
  { id: 10, name: 'Pregnancy Test', category: 'Blood Tests', description: 'A laboratory test to detect pregnancy markers.', sample: 'Blood / Urine', reportTime: 'Same day*', price: '₹250', popular: false },
  { id: 11, name: 'Uric Acid', category: 'Blood Tests', description: 'Measures uric acid levels in the blood.', sample: 'Blood', reportTime: 'Same day*', price: '₹250', popular: false },
  { id: 12, name: 'Full Body Wellness Package', category: 'Health Packages', description: 'A collection of commonly requested wellness tests.', sample: 'Blood', reportTime: '24–48 hours*', price: '₹1,499', popular: true }
];
