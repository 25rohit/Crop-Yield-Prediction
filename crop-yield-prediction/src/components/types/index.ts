export interface CropData {
  id: string;
  name: string;
  scientificName: string;
  season: 'Kharif' | 'Rabi' | 'Zaid';
  regions: string[];
  optimalConditions: {
    temperature: { min: number; max: number };
    rainfall: { min: number; max: number };
    humidity: { min: number; max: number };
    soilPH: { min: number; max: number };
  };
  averageYield: number; // tons per hectare
}

export interface WeatherData {
  temperature: number;
  rainfall: number;
  humidity: number;
  soilPH: number;
}

export interface PredictionInput {
  cropId: string;
  region: string;
  area: number; // in hectares
  weather: WeatherData;
  season: string;
}

export interface PredictionResult {
  predictedYield: number;
  totalProduction: number;
  confidence: number;
  recommendations: string[];
  riskFactors: string[];
}

export interface HistoricalData {
  year: number;
  crop: string;
  region: string;
  yield: number;
  production: number;
}

export interface TrainingDataPoint {
  temperature: number;
  rainfall: number;
  humidity: number;
  soilPH: number;
  yield: number;
}

export interface CropYieldDataset {
  [cropId: string]: number[][];
}

export interface MLModel {
  predict(inputs: number[]): Promise<number>;
  train(data: number[][]): Promise<void>;
  getAccuracy(): number;
}

export interface ModelMetrics {
  accuracy: number;
  mse: number;
  r2Score: number;
  trainingTime: number;
}

export interface WeatherPattern {
  avgTemp: number;
  avgRainfall: number;
  avgHumidity: number;
  avgSoilPH: number;
}