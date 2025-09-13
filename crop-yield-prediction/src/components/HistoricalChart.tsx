import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { BarChart3 } from 'lucide-react';
import { historicalYieldData } from '../data/historical';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface HistoricalChartProps {
  cropName: string;
  region: string;
}

export const HistoricalChart: React.FC<HistoricalChartProps> = ({ cropName, region }) => {
  const filteredData = historicalYieldData.filter(
    data => data.crop === cropName && data.region === region
  );

  if (filteredData.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-800">Historical Data</h2>
        </div>
        <div className="text-center text-gray-500 py-8">
          <p>No historical data available for {cropName} in {region}</p>
        </div>
      </div>
    );
  }

  const chartData = {
    labels: filteredData.map(data => data.year.toString()),
    datasets: [
      {
        label: 'Yield (tons/ha)',
        data: filteredData.map(data => data.yield),
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: `${cropName} Yield Trend in ${region}`,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Yield (tons/hectare)',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Year',
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-800">Historical Data</h2>
      </div>
      <div className="h-64">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
};