import { CropData } from '../types';

export const indianCrops: CropData[] = [
  {
    id: 'rice',
    name: 'Rice',
    scientificName: 'Oryza sativa',
    season: 'Kharif',
    regions: ['West Bengal', 'Uttar Pradesh', 'Andhra Pradesh', 'Punjab', 'Tamil Nadu', 'Odisha'],
    optimalConditions: {
      temperature: { min: 22, max: 32 },
      rainfall: { min: 1000, max: 2500 },
      humidity: { min: 70, max: 85 },
      soilPH: { min: 5.5, max: 7.0 }
    },
    averageYield: 2.4
  },
  {
    id: 'wheat',
    name: 'Wheat',
    scientificName: 'Triticum aestivum',
    season: 'Rabi',
    regions: ['Uttar Pradesh', 'Punjab', 'Haryana', 'Madhya Pradesh', 'Rajasthan', 'Bihar'],
    optimalConditions: {
      temperature: { min: 15, max: 25 },
      rainfall: { min: 300, max: 800 },
      humidity: { min: 50, max: 70 },
      soilPH: { min: 6.0, max: 7.5 }
    },
    averageYield: 3.2
  },
  {
    id: 'cotton',
    name: 'Cotton',
    scientificName: 'Gossypium hirsutum',
    season: 'Kharif',
    regions: ['Gujarat', 'Maharashtra', 'Telangana', 'Karnataka', 'Andhra Pradesh', 'Haryana'],
    optimalConditions: {
      temperature: { min: 20, max: 35 },
      rainfall: { min: 500, max: 1200 },
      humidity: { min: 60, max: 80 },
      soilPH: { min: 6.0, max: 8.0 }
    },
    averageYield: 1.8
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    scientificName: 'Saccharum officinarum',
    season: 'Kharif',
    regions: ['Uttar Pradesh', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Gujarat', 'Punjab'],
    optimalConditions: {
      temperature: { min: 20, max: 40 },
      rainfall: { min: 1000, max: 2000 },
      humidity: { min: 70, max: 90 },
      soilPH: { min: 6.0, max: 8.5 }
    },
    averageYield: 70.0
  },
  {
    id: 'maize',
    name: 'Maize',
    scientificName: 'Zea mays',
    season: 'Kharif',
    regions: ['Karnataka', 'Andhra Pradesh', 'Maharashtra', 'Uttar Pradesh', 'Madhya Pradesh', 'Tamil Nadu'],
    optimalConditions: {
      temperature: { min: 18, max: 35 },
      rainfall: { min: 600, max: 1200 },
      humidity: { min: 60, max: 75 },
      soilPH: { min: 6.0, max: 7.5 }
    },
    averageYield: 2.8
  },
  {
    id: 'soybean',
    name: 'Soybean',
    scientificName: 'Glycine max',
    season: 'Kharif',
    regions: ['Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Karnataka', 'Telangana', 'Andhra Pradesh'],
    optimalConditions: {
      temperature: { min: 20, max: 30 },
      rainfall: { min: 600, max: 1000 },
      humidity: { min: 65, max: 80 },
      soilPH: { min: 6.0, max: 7.5 }
    },
    averageYield: 1.2
  }
];

export const indianStates = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Gujarat', 'Haryana', 'Karnataka', 
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 
  'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'
];