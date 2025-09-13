import React from 'react';
import { Cloud, Thermometer, Droplets, TestTube } from 'lucide-react';
import { WeatherData } from '../types';

interface WeatherInputsProps {
  weather: WeatherData;
  onWeatherChange: (weather: WeatherData) => void;
}

export const WeatherInputs: React.FC<WeatherInputsProps> = ({ weather, onWeatherChange }) => {
  const handleChange = (field: keyof WeatherData, value: number) => {
    onWeatherChange({ ...weather, [field]: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <Cloud className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-800">Weather Parameters</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Thermometer className="w-4 h-4 text-red-500" />
            Temperature (°C)
          </label>
          <input
            type="number"
            value={weather.temperature}
            onChange={(e) => handleChange('temperature', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Enter temperature"
          />
        </div>
        
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Droplets className="w-4 h-4 text-blue-500" />
            Rainfall (mm)
          </label>
          <input
            type="number"
            value={weather.rainfall}
            onChange={(e) => handleChange('rainfall', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Enter rainfall"
          />
        </div>
        
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Cloud className="w-4 h-4 text-gray-500" />
            Humidity (%)
          </label>
          <input
            type="number"
            value={weather.humidity}
            onChange={(e) => handleChange('humidity', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Enter humidity"
            min="0"
            max="100"
          />
        </div>
        
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <TestTube className="w-4 h-4 text-purple-500" />
            Soil pH
          </label>
          <input
            type="number"
            step="0.1"
            value={weather.soilPH}
            onChange={(e) => handleChange('soilPH', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Enter soil pH"
            min="0"
            max="14"
          />
        </div>
      </div>
    </div>
  );
};