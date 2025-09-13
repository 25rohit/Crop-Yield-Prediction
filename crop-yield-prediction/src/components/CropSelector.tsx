import React from 'react';
import { Wheat, Droplets } from 'lucide-react';
import { indianCrops } from '../data/crops';

interface CropSelectorProps {
  selectedCrop: string;
  onCropChange: (cropId: string) => void;
}

export const CropSelector: React.FC<CropSelectorProps> = ({ selectedCrop, onCropChange }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <Wheat className="w-5 h-5 text-green-600" />
        <h2 className="text-xl font-semibold text-gray-800">Select Crop</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {indianCrops.map((crop) => (
          <div
            key={crop.id}
            onClick={() => onCropChange(crop.id)}
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${
              selectedCrop === crop.id
                ? 'border-green-500 bg-green-50'
                : 'border-gray-200 hover:border-green-300'
            }`}
          >
            <h3 className="font-semibold text-gray-800">{crop.name}</h3>
            <p className="text-sm text-gray-600 italic">{crop.scientificName}</p>
            <div className="mt-2 flex items-center gap-1">
              <Droplets className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-gray-600">{crop.season}</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Avg Yield: {crop.averageYield} tons/ha
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};