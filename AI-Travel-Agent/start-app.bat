@echo off
echo ========================================
echo Starting AI Weather-Aware Travel Assistant
echo ========================================
echo.

echo Checking if dependencies are installed...
if not exist "node_modules" (
    echo Dependencies not found. Running setup first...
    call setup-windows.bat
    if %errorlevel% neq 0 (
        echo Setup failed. Please run setup-windows.bat manually.
        pause
        exit /b 1
    )
)

echo Starting development server...
echo.
echo The application will be available at: http://localhost:8080/
echo.
echo Press Ctrl+C to stop the server when you're done.
echo.

npm run dev