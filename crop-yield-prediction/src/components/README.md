# Crop Yield Prediction Application

A comprehensive full-stack application for predicting crop yields in India using modern web technologies.

## Project Structure

```
crop-yield-prediction/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── CropSelector.tsx
│   │   ├── WeatherInputs.tsx
│   │   ├── RegionSelector.tsx
│   │   ├── PredictionResults.tsx
│   │   ├── HistoricalChart.tsx
│   │   └── Header.tsx
│   ├── data/
│   │   ├── crops.ts
│   │   └── historical.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── prediction.ts
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
└── index.html
```

## Setup Instructions

1. **Create a new folder** for your project:
   ```bash
   mkdir crop-yield-prediction
   cd crop-yield-prediction
   ```

2. **Initialize the project**:
   ```bash
   npm init -y
   ```

3. **Install dependencies**:
   ```bash
   npm install react@^18.3.1 react-dom@^18.3.1 lucide-react@^0.344.0 chart.js@^4.5.0 react-chartjs-2@^5.3.0 date-fns@^4.1.0
   ```

4. **Install dev dependencies**:
   ```bash
   npm install -D @types/react@^18.3.5 @types/react-dom@^18.3.0 @vitejs/plugin-react@^4.3.1 vite@^5.4.2 typescript@^5.5.3 tailwindcss@^3.4.1 autoprefixer@^10.4.18 postcss@^8.4.35 eslint@^9.9.1 @eslint/js@^9.9.1 eslint-plugin-react-hooks@^5.1.0-rc.0 eslint-plugin-react-refresh@^0.4.11 globals@^15.9.0 typescript-eslint@^8.3.0
   ```

5. **Copy all the configuration files** (package.json, tsconfig files, etc.)

6. **Create the folder structure** as shown above

7. **Copy all source files** into their respective folders

8. **Run the development server**:
   ```bash
   npm run dev
   ```

## For Production Deployment

### Backend Setup (Node.js + MongoDB)
1. Create a separate backend folder
2. Set up Express.js server
3. Configure MongoDB connection
4. Implement API endpoints for crop data and predictions

### Frontend Deployment
- Build: `npm run build`
- Deploy to Vercel, Netlify, or similar platform

## Features
- Interactive crop selection for major Indian crops
- Weather parameter inputs (temperature, rainfall, humidity, soil pH)
- Regional selection for Indian states
- AI-powered yield prediction algorithms
- Historical data visualization
- Export functionality for predictions
- Responsive design for mobile and desktop

## Technologies Used
- **Frontend**: React, TypeScript, Tailwind CSS
- **Charts**: Chart.js with React wrapper
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Styling**: Tailwind CSS

## API Integration (For Production)
Replace the mock prediction logic with actual API calls to your Node.js backend:

```typescript
// Example API call
const response = await fetch('/api/predict', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(predictionInput)
});
const result = await response.json();
```

## Database Schema (MongoDB)
```javascript
// Crop Schema
{
  _id: ObjectId,
  name: String,
  scientificName: String,
  season: String,
  regions: [String],
  optimalConditions: {
    temperature: { min: Number, max: Number },
    rainfall: { min: Number, max: Number },
    humidity: { min: Number, max: Number },
    soilPH: { min: Number, max: Number }
  },
  averageYield: Number
}

// Prediction Schema
{
  _id: ObjectId,
  userId: ObjectId,
  cropId: ObjectId,
  region: String,
  area: Number,
  weather: {
    temperature: Number,
    rainfall: Number,
    humidity: Number,
    soilPH: Number
  },
  prediction: {
    predictedYield: Number,
    totalProduction: Number,
    confidence: Number,
    recommendations: [String],
    riskFactors: [String]
  },
  createdAt: Date
}
```

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License
MIT License