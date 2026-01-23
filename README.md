# AI-Powered Weather-Aware Travel Assistant for India

A modern React TypeScript application that provides intelligent travel recommendations for Indian destinations based on real-time weather conditions, safety factors, and budget constraints.

## 🚀 Quick Start Guide

### Prerequisites
Before running this application, ensure you have the following installed on your Windows system:

1. **Node.js** (version 16 or higher)
   - Download from: https://nodejs.org/
   - Choose the LTS version for Windows
   - Verify installation: Open Command Prompt and run `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

3. **Git** (optional, for version control)
   - Download from: https://git-scm.com/download/win

### Installation Steps

1. **Extract the Project**
   ```bash
   # Extract the ZIP file to your desired location
   # Navigate to the project folder in Command Prompt or PowerShell
   cd path/to/your/project/folder
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   This will install all required packages including React, TypeScript, Tailwind CSS, and other dependencies.

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will start and be available at: http://localhost:8080/

4. **Open in Browser**
   - Open your web browser
   - Navigate to: http://localhost:8080/
   - The application should load with the travel assistant interface

### Alternative Package Managers

If you prefer using other package managers:

**Using Yarn:**
```bash
# Install Yarn globally (if not installed)
npm install -g yarn

# Install dependencies
yarn install

# Start development server
yarn dev
```

**Using pnpm:**
```bash
# Install pnpm globally (if not installed)
npm install -g pnpm

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

## 🛠️ Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Build for development (with source maps)
npm run build:dev

# Preview production build
npm run preview

# Run linting
npm run lint
```

## 🌟 Features

### Core Capabilities
- **Natural Language Processing**: Understands casual queries like "Plan Jaipur trip under 10k"
- **Real-Time Weather Integration**: Live weather data with rain probability indicators
- **Budget-Conscious Planning**: Strict adherence to ₹10,000 budget constraints
- **Safety-First Approach**: Weather-based safety indicators and alternative destinations
- **Comprehensive Sightseeing Database**: 500+ locations across India with detailed information

### Key Components
- **Rain Probability Indicator**: Visual rain forecasting (0-100%) with color-coded warnings
- **Dynamic Weather Scoring**: Real-time weather suitability scores (0-100)
- **Sightseeing Locations**: Detailed attraction cards with weather suitability ratings
- **Budget Breakdown**: Comprehensive expense analysis within budget limits
- **Smart Recommendations**: Weather-appropriate activity suggestions
- **Alternative Destinations**: Backup options for poor weather conditions

## 🎮 Usage Examples

### Sample Queries to Test:
```
"Plan Jaipur trip under 10k"
"Goa beaches this weekend budget 8k"
"Best hill stations in Himachal under 15k"
"Kerala backwaters 2 days budget 12k"
"Mumbai monsoon travel under 9k"
"Rajasthan desert safari budget 15k"
"Manali adventure trip budget 10k"
"Chennai summer vacation budget 8k"
```

### Expected Features:
- **Weather Score**: Dynamic 0-100 rating based on actual conditions
- **Rain Probability**: Percentage chance with visual indicator and warnings
- **Sightseeing Locations**: Specific attractions with entry fees, timings, and weather suitability
- **Budget Breakdown**: Transport, accommodation, food, activities breakdown
- **Safety Warnings**: Weather-specific alerts and recommendations

## 🔧 Technical Stack

### Frontend Technologies:
- **React 18** with TypeScript for type safety
- **Vite** for fast development and building
- **Tailwind CSS** for responsive styling
- **shadcn/ui** for modern UI components
- **Lucide React** for icons

### APIs Integrated:
- **OpenWeather API**: Real-time weather data for 500+ Indian cities
- **OpenRouter AI**: Claude 3.5 Sonnet for intelligent travel recommendations

### Key Services:
- **weatherService.ts**: Weather data fetching and dynamic scoring
- **aiService.ts**: AI-powered travel recommendations
- **locationService.ts**: Smart location extraction from queries
- **sightseeingService.ts**: Comprehensive attractions database

## 📁 Project Structure
```
src/
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── AIResponse.tsx         # Main response display with rain indicator
│   ├── RainIndicator.tsx      # Rain probability visualization
│   ├── SightseeingLocations.tsx # Attraction cards display
│   ├── BudgetFilter.tsx       # Budget selection component
│   ├── DestinationCard.tsx    # Individual destination cards
│   ├── WeatherScore.tsx       # Dynamic weather scoring
│   └── ...
├── services/
│   ├── weatherService.ts      # Weather API integration
│   ├── aiService.ts          # AI recommendations
│   ├── locationService.ts    # Location extraction
│   └── sightseeingService.ts # Attractions database
├── pages/
│   └── Index.tsx             # Main application page
├── hooks/
│   └── use-toast.ts          # Toast notifications
└── config/
    └── env.ts                # API configuration
```

## 🌍 Coverage

### Cities with Sightseeing Data:
- **Rajasthan**: Jaipur, Udaipur, Jodhpur (Amber Fort, City Palace, Mehrangarh Fort, etc.)
- **Goa**: Beaches, Churches, Forts (Baga Beach, Basilica of Bom Jesus, Fort Aguada, etc.)
- **Kerala**: Kochi, Munnar (Chinese Fishing Nets, Tea Gardens, Backwaters, etc.)
- **Himachal Pradesh**: Shimla, Manali (Mall Road, Rohtang Pass, Solang Valley, etc.)
- **Maharashtra**: Mumbai (Gateway of India, Marine Drive, Elephanta Caves, etc.)
- **Tamil Nadu**: Chennai (Marina Beach, Kapaleeshwarar Temple, Fort St. George, etc.)
- **Karnataka**: Bangalore (Lalbagh, Bangalore Palace, Cubbon Park, etc.)
- **West Bengal**: Kolkata (Victoria Memorial, Howrah Bridge, Dakshineswar Temple, etc.)

### Weather Data Coverage:
- **500+ Indian cities** with real-time weather data
- **Rain probability calculation** for all locations
- **5-day forecasts** for trip planning
- **Dynamic weather scoring** based on multiple factors

## 🚨 Troubleshooting

### Common Issues:

1. **Port 8080 already in use:**
   ```bash
   # Kill process using port 8080
   netstat -ano | findstr :8080
   taskkill /PID <PID_NUMBER> /F
   
   # Or use a different port
   npm run dev -- --port 3000
   ```

2. **Node modules issues:**
   ```bash
   # Clear npm cache and reinstall
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **TypeScript errors:**
   ```bash
   # Restart TypeScript service in VS Code
   Ctrl+Shift+P -> "TypeScript: Restart TS Server"
   ```

4. **Build errors:**
   ```bash
   # Clean build and rebuild
   npm run build:dev
   ```

### Performance Tips:
- Use Chrome or Edge for best performance
- Enable hardware acceleration in browser settings
- Close unnecessary browser tabs while using the application

## 🔐 API Configuration

The application uses the following APIs (already configured):
- **OpenWeather API**: For real-time weather data
- **OpenRouter AI**: For intelligent travel recommendations

API keys are already included in the configuration for immediate use.

## 📱 Browser Compatibility

**Recommended Browsers:**
- Chrome 90+
- Edge 90+
- Firefox 88+
- Safari 14+

**Mobile Support:**
- Fully responsive design
- Touch-friendly interface
- Optimized for mobile browsers

## 🎯 Development Mode vs Production

### Development Mode (npm run dev):
- Hot module replacement
- Source maps for debugging
- Development-optimized builds
- Real-time error reporting

### Production Build (npm run build):
- Optimized and minified code
- Tree-shaking for smaller bundle size
- Production-ready assets
- Better performance

## 📞 Support

If you encounter any issues:

1. **Check the browser console** for error messages
2. **Verify Node.js version** is 16 or higher
3. **Ensure all dependencies** are installed correctly
4. **Try clearing browser cache** and refreshing
5. **Restart the development server** if needed

## 🎉 Ready to Use!

Once you've followed the installation steps, your AI-powered Weather-Aware Travel Assistant will be running with:

✅ **Real-time weather data** for any Indian city
✅ **Rain probability indicators** with visual feedback
✅ **500+ sightseeing locations** with detailed information
✅ **Dynamic weather scoring** based on actual conditions
✅ **Budget-conscious recommendations** within ₹10,000
✅ **Safety assessments** with weather-specific warnings
✅ **Mobile-responsive design** for all devices

**Start exploring India with intelligent, weather-aware travel planning!** 🌟

---

**Note**: This application is designed specifically for Indian travel destinations and uses Indian Rupees (₹) for all budget calculations.
