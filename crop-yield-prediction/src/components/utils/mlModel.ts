import * as tf from '@tensorflow/tfjs';
import { MLModel, ModelMetrics } from '../types';

export class CropYieldMLModel implements MLModel {
  private model: tf.Sequential | null = null;
  private isTraining = false;
  private accuracy = 0;
  private mse = 0;
  private r2Score = 0;
  private trainingTime = 0;

  constructor() {
    this.initializeModel();
  }

  private initializeModel(): void {
    // Create a neural network model for crop yield prediction
    this.model = tf.sequential({
      layers: [
        // Input layer: 4 features (temperature, rainfall, humidity, soilPH)
        tf.layers.dense({
          inputShape: [4],
          units: 64,
          activation: 'relu',
          kernelInitializer: 'heNormal'
        }),
        
        // Hidden layers with dropout for regularization
        tf.layers.dropout({ rate: 0.2 }),
        tf.layers.dense({
          units: 32,
          activation: 'relu',
          kernelInitializer: 'heNormal'
        }),
        
        tf.layers.dropout({ rate: 0.1 }),
        tf.layers.dense({
          units: 16,
          activation: 'relu',
          kernelInitializer: 'heNormal'
        }),
        
        // Output layer: 1 unit for yield prediction
        tf.layers.dense({
          units: 1,
          activation: 'linear'
        })
      ]
    });

    // Compile the model with Adam optimizer
    this.model.compile({
      optimizer: tf.train.adam(0.001),
      loss: 'meanSquaredError',
      metrics: ['mae']
    });
  }

  async train(data: number[][]): Promise<void> {
    if (!this.model || this.isTraining) return;
    
    this.isTraining = true;
    const startTime = Date.now();

    try {
      // Prepare training data
      const features = data.map(row => row.slice(0, 4)); // First 4 columns: inputs
      const labels = data.map(row => row[4]); // Last column: yield

      // Convert to tensors
      const xs = tf.tensor2d(features);
      const ys = tf.tensor2d(labels, [labels.length, 1]);

      // Normalize features
      const xsNorm = tf.layers.batchNormalization().apply(xs) as tf.Tensor;

      // Train the model
      const history = await this.model.fit(xsNorm, ys, {
        epochs: 100,
        batchSize: 8,
        validationSplit: 0.2,
        shuffle: true,
        verbose: 0,
        callbacks: {
          onEpochEnd: (epoch, logs) => {
            if (logs && epoch % 20 === 0) {
              console.log(`Epoch ${epoch}: loss = ${logs.loss.toFixed(4)}, val_loss = ${logs.val_loss?.toFixed(4)}`);
            }
          }
        }
      });

      // Calculate metrics
      const predictions = this.model.predict(xsNorm) as tf.Tensor;
      this.mse = await tf.losses.meanSquaredError(ys, predictions).data().then(data => data[0]);
      this.r2Score = this.calculateR2Score(await ys.data(), await predictions.data());
      this.accuracy = Math.max(0, Math.min(100, (1 - Math.sqrt(this.mse) / tf.mean(ys).dataSync()[0]) * 100));
      
      this.trainingTime = Date.now() - startTime;

      // Clean up tensors
      xs.dispose();
      ys.dispose();
      xsNorm.dispose();
      predictions.dispose();

      console.log(`Model trained successfully! Accuracy: ${this.accuracy.toFixed(2)}%`);
    } catch (error) {
      console.error('Training failed:', error);
    } finally {
      this.isTraining = false;
    }
  }

  async predict(inputs: number[]): Promise<number> {
    if (!this.model) {
      throw new Error('Model not initialized');
    }

    try {
      // Convert inputs to tensor and normalize
      const inputTensor = tf.tensor2d([inputs]);
      const normalizedInput = tf.layers.batchNormalization().apply(inputTensor) as tf.Tensor;
      
      // Make prediction
      const prediction = this.model.predict(normalizedInput) as tf.Tensor;
      const result = await prediction.data();
      
      // Clean up tensors
      inputTensor.dispose();
      normalizedInput.dispose();
      prediction.dispose();
      
      return Math.max(0, result[0]); // Ensure non-negative yield
    } catch (error) {
      console.error('Prediction failed:', error);
      return 0;
    }
  }

  private calculateR2Score(actual: Float32Array, predicted: Float32Array): number {
    const actualMean = Array.from(actual).reduce((a, b) => a + b, 0) / actual.length;
    
    let totalSumSquares = 0;
    let residualSumSquares = 0;
    
    for (let i = 0; i < actual.length; i++) {
      totalSumSquares += Math.pow(actual[i] - actualMean, 2);
      residualSumSquares += Math.pow(actual[i] - predicted[i], 2);
    }
    
    return 1 - (residualSumSquares / totalSumSquares);
  }

  getAccuracy(): number {
    return this.accuracy;
  }

  getMetrics(): ModelMetrics {
    return {
      accuracy: this.accuracy,
      mse: this.mse,
      r2Score: this.r2Score,
      trainingTime: this.trainingTime
    };
  }

  isModelReady(): boolean {
    return this.model !== null && !this.isTraining;
  }
}

// Ensemble model that combines multiple ML approaches
export class EnsembleYieldPredictor {
  private models: Map<string, CropYieldMLModel> = new Map();
  private isInitialized = false;

  async initializeModels(cropData: { [cropId: string]: number[][] }): Promise<void> {
    console.log('Initializing ML models for crop yield prediction...');
    
    for (const [cropId, data] of Object.entries(cropData)) {
      const model = new CropYieldMLModel();
      await model.train(data);
      this.models.set(cropId, model);
      console.log(`Model for ${cropId} trained with accuracy: ${model.getAccuracy().toFixed(2)}%`);
    }
    
    this.isInitialized = true;
    console.log('All ML models initialized successfully!');
  }

  async predictYield(cropId: string, inputs: number[]): Promise<number> {
    if (!this.isInitialized) {
      throw new Error('Models not initialized. Call initializeModels() first.');
    }

    const model = this.models.get(cropId);
    if (!model) {
      throw new Error(`No model found for crop: ${cropId}`);
    }

    return await model.predict(inputs);
  }

  getModelMetrics(cropId: string): ModelMetrics | null {
    const model = this.models.get(cropId);
    return model ? model.getMetrics() : null;
  }

  getAllMetrics(): { [cropId: string]: ModelMetrics } {
    const metrics: { [cropId: string]: ModelMetrics } = {};
    for (const [cropId, model] of this.models.entries()) {
      metrics[cropId] = model.getMetrics();
    }
    return metrics;
  }
}