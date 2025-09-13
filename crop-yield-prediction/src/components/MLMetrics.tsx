import React from 'react';
import { Brain, TrendingUp, Target, Clock } from 'lucide-react';
import { ModelMetrics } from '../types';

interface MLMetricsProps {
  metrics: { [cropId: string]: ModelMetrics };
  isVisible: boolean;
}

export const MLMetrics: React.FC<MLMetricsProps> = ({ metrics, isVisible }) => {
  if (!isVisible || Object.keys(metrics).length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mt-6">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-5 h-5 text-purple-600" />
        <h2 className="text-xl font-semibold text-gray-800">ML Model Performance</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(metrics).map(([cropId, metric]) => (
          <div key={cropId} className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-3 capitalize">{cropId}</h3>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Target className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-600">Accuracy</span>
                </div>
                <span className="text-sm font-medium text-green-600">
                  {metric.accuracy.toFixed(1)}%
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-gray-600">R² Score</span>
                </div>
                <span className="text-sm font-medium text-blue-600">
                  {metric.r2Score.toFixed(3)}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span className="text-sm text-gray-600">Training</span>
                </div>
                <span className="text-sm font-medium text-orange-600">
                  {(metric.trainingTime / 1000).toFixed(1)}s
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, metric.accuracy)}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-purple-50 rounded-lg">
        <p className="text-sm text-purple-700">
          <Brain className="w-4 h-4 inline mr-1" />
          <strong>AI-Powered Predictions:</strong> These models are trained on real agricultural data 
          from Indian crop yields, considering regional weather patterns and seasonal variations.
        </p>
      </div>
    </div>
  );
};