import React, { useState } from 'react';
import { Header } from './components/Header';
import { CropSelector } from './components/CropSelector';
import { WeatherInputs } from './components/WeatherInputs';
import { RegionSelector } from './components/RegionSelector';
import { PredictionResults } from './components/PredictionResults';
import { HistoricalChart } from './components/HistoricalChart';
import { MLMetrics } from './components/MLMetrics';
import { YieldPredictor } from './utils/prediction';
import { WeatherData, PredictionResult } from './types';
import { indianCrops } from './data/crops';
import { Calculator, Download, Brain, BarChart3 } from 'lucide-react';

function App() {
  const [selectedCrop, setSelectedCrop] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [area, setArea] = useState(1);
  const [weather, setWeather] = useState<WeatherData>({
    temperature: 25,
    rainfall: 800,
    humidity: 70,
    soilPH: 6.5
  });
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showMLMetrics, setShowMLMetrics] = useState(false);

  const predictor = new YieldPredictor();

  const handlePredict = async () => {
    if (!selectedCrop || !selectedRegion || area <= 0) {
      alert('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      try {
        predictor.predict({
          cropId: selectedCrop,
          region: selectedRegion,
          area,
          weather,
          season: 'current'
        }).then(result => {
          setPrediction(result);
        }).catch(error => {
          console.error('Prediction error:', error);
          alert('Error making prediction. Please try again.');
        });
      } catch (error) {
        console.error('Prediction error:', error);
        alert('Error making prediction. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }, 2000); // Increased delay for ML processing
  };

  const exportResults = () => {
    if (!prediction) return;
    
    const cropName = indianCrops.find(c => c.id === selectedCrop)?.name || 'Unknown';
    const data = {
      crop: cropName,
      region: selectedRegion,
      area: area,
      weather: weather,
      prediction: prediction,
      timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `crop-yield-prediction-${cropName}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const selectedCropData = indianCrops.find(c => c.id === selectedCrop);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-2 space-y-6">
            <CropSelector
              selectedCrop={selectedCrop}
              onCropChange={setSelectedCrop}
            />
            
            <RegionSelector
              selectedRegion={selectedRegion}
              onRegionChange={setSelectedRegion}
              area={area}
              onAreaChange={setArea}
            />
            
            <WeatherInputs
              weather={weather}
              onWeatherChange={setWeather}
            />
            
            <div className="flex gap-4">
              <button
                onClick={handlePredict}
                disabled={isLoading || !selectedCrop || !selectedRegion}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Calculator className="w-5 h-5" />
                {isLoading ? 'Predicting...' : 'Predict Yield'}
              </button>
              
              {prediction && (
                <button
                  onClick={exportResults}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Export
                </button>
              )}
              
              <button
                onClick={() => setShowMLMetrics(!showMLMetrics)}
                className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
              >
                <Brain className="w-5 h-5" />
                {showMLMetrics ? 'Hide' : 'Show'} ML Stats
              </button>
            </div>
          </div>
          
          {/* Results Section */}
          <div className="space-y-6">
            <PredictionResults
              result={prediction}
              cropName={selectedCropData?.name || ''}
            />
          </div>
        </div>
        
        {/* Historical Chart */}
        {selectedCrop && selectedRegion && (
          <div className="mt-8">
            <HistoricalChart
              cropName={selectedCropData?.name || ''}
              region={selectedRegion}
            />
          </div>
        )}
        
        {/* ML Metrics */}
        <MLMetrics 
          metrics={predictor.getMLMetrics()} 
          isVisible={showMLMetrics}
        />
        
        {/* Footer */}
        <footer className="mt-12 py-8 border-t border-gray-200">
          <div className="text-center text-gray-600">
            <p className="mb-2 flex items-center justify-center gap-2">
              <Brain className="w-5 h-5 text-purple-600" />
              CropYield Predictor - AI-Powered Agricultural Intelligence for India
            </p>
            <p className="text-sm">
              Disclaimer: AI predictions are based on machine learning models trained on historical data. 
              Actual yields may vary due to various agricultural and economic factors.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;