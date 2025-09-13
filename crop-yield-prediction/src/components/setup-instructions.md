# Quick Setup Instructions

## Method 1: Manual Copy (Recommended)

1. **Create project folder**:
   ```bash
   mkdir crop-yield-prediction
   cd crop-yield-prediction
   ```

2. **Copy package.json first** and run:
   ```bash
   npm install
   ```

3. **Create folder structure**:
   ```bash
   mkdir -p src/components src/data src/types src/utils public
   ```

4. **Copy files in this order**:
   - Configuration files (tsconfig.json, vite.config.ts, etc.)
   - index.html
   - src/types/index.ts
   - src/data/crops.ts
   - src/data/historical.ts
   - src/utils/prediction.ts
   - All component files in src/components/
   - src/App.tsx
   - src/main.tsx
   - src/index.css

5. **Start development server**:
   ```bash
   npm run dev
   ```

## Method 2: Git Clone (If you have Git)

If you want to use Git version control:

1. **Initialize Git repository**:
   ```bash
   git init crop-yield-prediction
   cd crop-yield-prediction
   ```

2. **Copy all files** to this folder

3. **Add and commit**:
   ```bash
   git add .
   git commit -m "Initial commit: Crop yield prediction app"
   ```

## Method 3: Download from Deployed Site

1. Visit the deployed site: https://dainty-scone-eddd13.netlify.app
2. Use browser developer tools to inspect and copy source files
3. Or use wget/curl to download the built files

## File Copying Checklist

### Root Files:
- [ ] package.json
- [ ] tsconfig.json
- [ ] tsconfig.app.json
- [ ] tsconfig.node.json
- [ ] vite.config.ts
- [ ] tailwind.config.js
- [ ] postcss.config.js
- [ ] eslint.config.js
- [ ] index.html

### Source Files:
- [ ] src/main.tsx
- [ ] src/App.tsx
- [ ] src/index.css
- [ ] src/vite-env.d.ts
- [ ] src/types/index.ts
- [ ] src/data/crops.ts
- [ ] src/data/historical.ts
- [ ] src/utils/prediction.ts

### Components:
- [ ] src/components/Header.tsx
- [ ] src/components/CropSelector.tsx
- [ ] src/components/WeatherInputs.tsx
- [ ] src/components/RegionSelector.tsx
- [ ] src/components/PredictionResults.tsx
- [ ] src/components/HistoricalChart.tsx

## Troubleshooting

### Common Issues:
1. **Module not found errors**: Make sure all dependencies are installed
2. **TypeScript errors**: Ensure all tsconfig files are copied correctly
3. **Styling issues**: Verify Tailwind CSS is configured properly
4. **Chart not displaying**: Check if Chart.js dependencies are installed

### Dependencies Check:
```bash
npm list --depth=0
```

Should show all required packages including:
- react, react-dom
- lucide-react
- chart.js, react-chartjs-2
- date-fns
- And all dev dependencies

## Next Steps After Setup

1. **Test the application** locally
2. **Customize crop data** for your specific needs
3. **Add real weather API integration**
4. **Set up MongoDB backend** for production
5. **Deploy to your preferred platform**

## Production Deployment Options

### Frontend:
- Vercel (recommended for React apps)
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

### Backend:
- Railway
- Render
- Heroku
- AWS EC2
- DigitalOcean

### Database:
- MongoDB Atlas (cloud)
- Local MongoDB instance
- PostgreSQL alternative