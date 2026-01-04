# 🚀 Deployment Guide - Windows Setup

## 📦 Package Contents

When you extract the ZIP file, you should see:

```
ai-travel-assistant/
├── src/                     # Source code
├── public/                  # Static assets
├── node_modules/           # Dependencies (if included)
├── package.json            # Project configuration
├── package-lock.json       # Dependency lock file
├── README.md              # Main documentation
├── setup-windows.bat      # Automated setup script
├── start-app.bat          # Quick start script
├── DEPLOYMENT_GUIDE.md    # This file
└── ... (other config files)
```

## 🎯 Quick Setup (Recommended)

### Option 1: Automated Setup
1. **Extract ZIP file** to your desired location
2. **Double-click `setup-windows.bat`** - This will:
   - Check Node.js installation
   - Install all dependencies automatically
   - Verify everything is working
3. **Double-click `start-app.bat`** to launch the application
4. **Open browser** to http://localhost:8080/

### Option 2: Manual Setup
1. **Extract ZIP file**
2. **Open Command Prompt or PowerShell**
3. **Navigate to project folder:**
   ```cmd
   cd C:\path\to\your\extracted\folder
   ```
4. **Install dependencies:**
   ```cmd
   npm install
   ```
5. **Start application:**
   ```cmd
   npm run dev
   ```
6. **Open browser** to http://localhost:8080/

## 🔧 Prerequisites Installation

### Installing Node.js on Windows:

1. **Download Node.js:**
   - Go to: https://nodejs.org/
   - Click "Download for Windows"
   - Choose the LTS version (recommended)

2. **Install Node.js:**
   - Run the downloaded installer
   - Follow the installation wizard
   - Make sure to check "Add to PATH" option
   - Restart your computer after installation

3. **Verify Installation:**
   ```cmd
   node --version
   npm --version
   ```

### Alternative: Using Chocolatey (Advanced)
```cmd
# Install Chocolatey first (run as Administrator)
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# Install Node.js via Chocolatey
choco install nodejs
```

## 🌐 Network Configuration

### Firewall Settings:
If Windows Firewall blocks the application:
1. Go to **Windows Security** → **Firewall & network protection**
2. Click **Allow an app through firewall**
3. Add **Node.js** to the allowed apps list

### Port Configuration:
- Default port: **8080**
- If port 8080 is busy, use: `npm run dev -- --port 3000`
- Check port usage: `netstat -ano | findstr :8080`

## 📁 File Structure After Setup

```
ai-travel-assistant/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # UI components
│   │   ├── AIResponse.tsx  # Main response display
│   │   ├── RainIndicator.tsx # Rain probability
│   │   └── ...
│   ├── services/           # API services
│   │   ├── weatherService.ts
│   │   ├── aiService.ts
│   │   └── ...
│   ├── pages/              # Application pages
│   └── ...
├── public/                 # Static files
├── node_modules/          # Installed dependencies
├── dist/                  # Built files (after npm run build)
└── ...
```

## 🔍 Troubleshooting Common Issues

### 1. "Node.js not found" Error
**Solution:**
- Reinstall Node.js from https://nodejs.org/
- Make sure to restart Command Prompt after installation
- Verify with: `node --version`

### 2. "npm install" Fails
**Solutions:**
```cmd
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rmdir /s node_modules
del package-lock.json
npm install

# Use different registry if needed
npm install --registry https://registry.npmjs.org/
```

### 3. Port 8080 Already in Use
**Solutions:**
```cmd
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or use different port
npm run dev -- --port 3000
```

### 4. Browser Shows "Cannot Connect"
**Check:**
- Development server is running (should show "Local: http://localhost:8080/")
- Correct URL in browser
- Windows Firewall settings
- Antivirus software blocking connections

### 5. Application Loads but Features Don't Work
**Solutions:**
- Check browser console for errors (F12 → Console)
- Try different browser (Chrome recommended)
- Clear browser cache and cookies
- Disable browser extensions temporarily

## 🎮 Testing the Application

### Quick Test Checklist:
1. **Application loads** at http://localhost:8080/
2. **Search functionality** works with queries like "Jaipur trip under 10k"
3. **Weather data** displays with scores and rain probability
4. **Sightseeing locations** appear with detailed information
5. **Budget breakdown** shows within specified limits
6. **Mobile responsive** design works on smaller screens

### Sample Test Queries:
```
"Plan Jaipur trip under 10k"
"Goa beaches this weekend budget 8k"
"Mumbai monsoon travel under 9k"
"Manali hill station budget 12k"
"Kerala backwaters 2 days budget 10k"
```

## 🏗️ Building for Production

### Create Production Build:
```cmd
npm run build
```

### Preview Production Build:
```cmd
npm run preview
```

### Deploy to Web Server:
1. Run `npm run build`
2. Copy contents of `dist/` folder to your web server
3. Configure server to serve `index.html` for all routes

## 📊 Performance Optimization

### For Better Performance:
1. **Use Chrome or Edge** browsers
2. **Close unnecessary tabs** while using the app
3. **Enable hardware acceleration** in browser settings
4. **Use production build** for deployment (`npm run build`)

### System Requirements:
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 500MB free space for dependencies
- **Internet**: Stable connection for weather API calls
- **Browser**: Modern browser with JavaScript enabled

## 🔐 Security Notes

### API Keys:
- Weather and AI API keys are pre-configured
- Keys are included for immediate functionality
- For production use, consider using environment variables

### Data Privacy:
- No personal data is stored locally
- Location data is only used for weather queries
- All API calls are made client-side

## 📞 Support & Help

### If You Need Help:

1. **Check this guide** for common solutions
2. **Look at browser console** (F12) for error messages
3. **Verify Node.js version** is 16 or higher
4. **Try the automated setup scripts** first
5. **Restart your computer** if issues persist

### Useful Commands:
```cmd
# Check versions
node --version
npm --version

# Clear everything and start fresh
rmdir /s node_modules
del package-lock.json
npm cache clean --force
npm install

# Start with different port
npm run dev -- --port 3000

# Build for production
npm run build
```

## ✅ Success Indicators

You'll know everything is working when:
- ✅ Development server starts without errors
- ✅ Browser loads the application at http://localhost:8080/
- ✅ Search queries return weather data and recommendations
- ✅ Rain probability indicators show percentages
- ✅ Sightseeing locations display with detailed information
- ✅ Budget breakdowns appear within specified limits
- ✅ Application is responsive on mobile devices

## 🎉 You're All Set!

Once everything is running, you'll have a fully functional AI-powered travel assistant that provides:
- Real-time weather data for Indian cities
- Rain probability forecasting
- Comprehensive sightseeing recommendations
- Budget-conscious travel planning
- Safety assessments and warnings

**Happy travels! 🌟**