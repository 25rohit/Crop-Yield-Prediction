import React from 'react';
import { Sprout, BarChart3 } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Sprout className="w-8 h-8" />
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">CropYield Predictor</h1>
              <p className="text-green-100 text-sm">AI-Powered Agricultural Intelligence for India</p>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="text-right text-sm">
              <p className="text-green-100">Supporting Indian Agriculture</p>
              <p className="text-green-200 font-medium">Smart Farming Solutions</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};