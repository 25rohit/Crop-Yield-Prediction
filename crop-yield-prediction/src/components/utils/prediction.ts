import { CropData, WeatherData, PredictionInput, PredictionResult } from '../types';
import { indianCrops } from '../data/crops';
import { EnsembleYieldPredictor } from './mlModel';
import { cropYieldTrainingData, regionalWeatherPatterns, seasonalFactors } from '../data/trainingData';

export class YieldPredictor {
  private mlPredictor: EnsembleYieldPredictor;
  private isMLReady = false;

  constructor() {
    this.mlPredictor = new EnsembleYieldPredictor();
    this.initializeML();
  }

  private async initializeML(): Promise<void> {
    try {
      await this.mlPredictor.initializeModels(cropYieldTrainingData);
      this.isMLReady = true;
      console.log('ML models ready for predictions!');
    } catch (error) {
      console.error('Failed to initialize ML models:', error);
      this.isMLReady = false;
    }
  }

  private calculateOptimalityScore(crop: CropData, weather: WeatherData): number {
    const { optimalConditions } = crop;
    
    // Calculate scores for each parameter (0-1 scale)
    const tempScore = this.getParameterScore(
      weather.temperature,
      optimalConditions.temperature.min,
      optimalConditions.temperature.max
    );
    
    const rainfallScore = this.getParameterScore(
      weather.rainfall,
      optimalConditions.rainfall.min,
      optimalConditions.rainfall.max
    );
    
    const humidityScore = this.getParameterScore(
      weather.humidity,
      optimalConditions.humidity.min,
      optimalConditions.humidity.max
    );
    
    const pHScore = this.getParameterScore(
      weather.soilPH,
      optimalConditions.soilPH.min,
      optimalConditions.soilPH.max
    );
    
    // Weighted average (rainfall and temperature are more important)
    return (tempScore * 0.3 + rainfallScore * 0.35 + humidityScore * 0.2 + pHScore * 0.15);
  }
  
  private getParameterScore(value: number, min: number, max: number): number {
    if (value >= min && value <= max) {
      // Within optimal range
      const midpoint = (min + max) / 2;
      const distance = Math.abs(value - midpoint);
      const maxDistance = (max - min) / 2;
      return 1 - (distance / maxDistance) * 0.1; // 90-100% score within range
    } else {
      // Outside optimal range
      const penalty = value < min ? (min - value) / min : (value - max) / max;
      return Math.max(0, 1 - penalty);
    }
  }
  
  private async getMLPrediction(cropId: string, weather: WeatherData, region: string): Promise<number> {
    if (!this.isMLReady) {
      console.log('ML models not ready, using traditional algorithm');
      return 0;
    }

    try {
      // Apply regional and seasonal adjustments to weather data
      const regionalPattern = regionalWeatherPatterns[region];
      const crop = indianCrops.find(c => c.id === cropId);
      const seasonalFactor = crop ? seasonalFactors[crop.season] : seasonalFactors['Kharif'];

      // Adjust inputs based on regional patterns and seasonal factors
      const adjustedInputs = [
        weather.temperature * (regionalPattern ? regionalPattern.avgTemp / 25 : 1) * seasonalFactor.tempFactor,
        weather.rainfall * (regionalPattern ? regionalPattern.avgRainfall / 800 : 1) * seasonalFactor.rainfallFactor,
        weather.humidity * (regionalPattern ? regionalPattern.avgHumidity / 70 : 1) * seasonalFactor.humidityFactor,
        weather.soilPH
      ];

      const mlYield = await this.mlPredictor.predictYield(cropId, adjustedInputs);
      return mlYield;
    } catch (error) {
      console.error('ML prediction failed:', error);
      return 0;
    }
  }

  private generateRecommendations(crop: CropData, weather: WeatherData, optimality: number): string[] {
    const recommendations: string[] = [];
    const { optimalConditions } = crop;
    
    if (weather.temperature < optimalConditions.temperature.min) {
      recommendations.push(`Temperature is below optimal range. Consider using crop protection methods or delaying sowing.`);
    } else if (weather.temperature > optimalConditions.temperature.max) {
      recommendations.push(`Temperature is high. Ensure adequate irrigation and consider heat-resistant varieties.`);
    }
    
    if (weather.rainfall < optimalConditions.rainfall.min) {
      recommendations.push(`Low rainfall detected. Plan for supplemental irrigation systems.`);
    } else if (weather.rainfall > optimalConditions.rainfall.max) {
      recommendations.push(`Excess rainfall expected. Ensure proper drainage to prevent waterlogging.`);
    }
    
    if (weather.humidity < optimalConditions.humidity.min) {
      recommendations.push(`Low humidity levels. Monitor for pest attacks and ensure adequate soil moisture.`);
    } else if (weather.humidity > optimalConditions.humidity.max) {
      recommendations.push(`High humidity may increase disease risk. Consider fungicide applications.`);
    }
    
    if (weather.soilPH < optimalConditions.soilPH.min) {
      recommendations.push(`Soil is acidic. Consider lime application to improve pH levels.`);
    } else if (weather.soilPH > optimalConditions.soilPH.max) {
      recommendations.push(`Soil is alkaline. Consider organic matter addition or sulfur application.`);
    }
    
    if (optimality > 0.8) {
      recommendations.push(`Excellent growing conditions! Consider premium seed varieties for maximum yield.`);
    } else if (optimality > 0.6) {
      recommendations.push(`Good growing conditions. Follow standard agricultural practices.`);
    } else {
      recommendations.push(`Challenging conditions detected. Consider crop insurance and risk mitigation strategies.`);
    }
    
    return recommendations;
  }
  
  private identifyRiskFactors(crop: CropData, weather: WeatherData, region: string): string[] {
    const risks: string[] = [];
    
    // Weather-based risks
    if (weather.rainfall > crop.optimalConditions.rainfall.max * 1.2) {
      risks.push('High flood risk due to excessive rainfall');
    }
    if (weather.rainfall < crop.optimalConditions.rainfall.min * 0.7) {
      risks.push('Drought risk due to insufficient rainfall');
    }
    if (weather.temperature > crop.optimalConditions.temperature.max + 5) {
      risks.push('Heat stress risk affecting crop growth');
    }
    if (weather.humidity > 85) {
      risks.push('High disease pressure due to excessive humidity');
    }
    
    // Regional risks (simplified)
    const regionalRisks: { [key: string]: string[] } = {
      'Punjab': ['Water table depletion', 'Soil salinity'],
      'Maharashtra': ['Irregular monsoon patterns', 'Pest outbreaks'],
      'West Bengal': ['Cyclone damage risk', 'Flood damage'],
      'Rajasthan': ['Desert locust attacks', 'Water scarcity'],
      'Karnataka': ['Erratic rainfall', 'Market price volatility']
    };
    
    if (regionalRisks[region]) {
      risks.push(...regionalRisks[region]);
    }
    
    return risks;
  }
  
  async predict(input: PredictionInput): Promise<PredictionResult> {
    const crop = indianCrops.find(c => c.id === input.cropId);
    if (!crop) {
      throw new Error('Crop not found');
    }
    
    // Get ML prediction if available
    let predictedYield = 0;
    let confidence = 0;
    
    if (this.isMLReady) {
      try {
        predictedYield = await this.getMLPrediction(input.cropId, input.weather, input.region);
        const modelMetrics = this.mlPredictor.getModelMetrics(input.cropId);
        confidence = modelMetrics ? modelMetrics.accuracy : 85;
        console.log(`ML Prediction for ${input.cropId}: ${predictedYield.toFixed(2)} tons/ha (${confidence.toFixed(1)}% confidence)`);
      } catch (error) {
        console.error('ML prediction failed, falling back to traditional method');
        this.isMLReady = false;
      }
    }
    
    // Fallback to traditional algorithm if ML fails
    if (!this.isMLReady || predictedYield <= 0) {
      console.log('Using traditional prediction algorithm');
      const optimality = this.calculateOptimalityScore(crop, input.weather);
      predictedYield = crop.averageYield * optimality;
      
      // Apply regional modifiers
      const regionalModifiers: { [key: string]: number } = {
        'Punjab': 1.15, 'Haryana': 1.10, 'West Bengal': 1.05,
        'Uttar Pradesh': 1.02, 'Maharashtra': 0.98, 'Gujarat': 1.08,
        'Karnataka': 0.95, 'Tamil Nadu': 0.92, 'Andhra Pradesh': 0.90
      };
      
      const modifier = regionalModifiers[input.region] || 1.0;
      predictedYield *= modifier;
      
      // Add variability
      const variability = 0.85 + Math.random() * 0.3;
      predictedYield *= variability;
      
      confidence = Math.min(95, optimality * 100);
    }

    // Calculate optimality score for recommendations
    const optimality = this.calculateOptimalityScore(crop, input.weather);
    const totalProduction = predictedYield * input.area;
    
    const recommendations = this.generateRecommendations(crop, input.weather, optimality);
    const riskFactors = this.identifyRiskFactors(crop, input.weather, input.region);
    
    return {
      predictedYield: Math.round(predictedYield * 100) / 100,
      totalProduction: Math.round(totalProduction * 100) / 100,
      confidence: Math.round(confidence),
      recommendations,
      riskFactors
    };
  }

  getMLMetrics(): { [cropId: string]: any } {
    return this.isMLReady ? this.mlPredictor.getAllMetrics() : {};
  }
}