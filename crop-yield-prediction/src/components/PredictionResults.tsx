import React from 'react';
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle, Brain } from 'lucide-react';
import { PredictionResult } from '../types';

interface PredictionResultsProps {
  result: PredictionResult | null;
  cropName: string;
}

export const PredictionResults: React.FC<PredictionResultsProps> = ({ result, cropName }) => {
  if (!result) {
    return (
      <div className="bg-gray-50 rounded-lg p-8 text-center">
        <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600">Enter all parameters and click predict to see results</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Main Results */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-600" />
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-800">AI Prediction Results</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <h3 className="text-sm font-medium text-gray-600 mb-1">Predicted Yield</h3>
            <p className="text-2xl font-bold text-green-600">
              {result.predictedYield} <span className="text-sm font-normal">tons/ha</span>
            </p>
          </div>
          
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-medium text-gray-600 mb-1">Total Production</h3>
            <p className="text-2xl font-bold text-blue-600">
              {result.totalProduction} <span className="text-sm font-normal">tons</span>
            </p>
          </div>
          
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <h3 className="text-sm font-medium text-gray-600 mb-1">Confidence</h3>
            <p className="text-2xl font-bold text-purple-600">
              {result.confidence}<span className="text-sm font-normal">%</span>
            </p>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-800">Recommendations</h3>
        </div>
        <div className="space-y-2">
          {result.recommendations.map((rec, index) => (
            <div key={index} className="flex items-start gap-2 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-gray-700">{rec}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Factors */}
      {result.riskFactors.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h3 className="text-lg font-semibold text-gray-800">Risk Factors</h3>
          </div>
          <div className="space-y-2">
            {result.riskFactors.map((risk, index) => (
              <div key={index} className="flex items-start gap-2 p-3 bg-amber-50 rounded-lg">
                <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-700">{risk}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};