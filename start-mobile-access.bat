@echo off
echo ========================================
echo Starting Ngrok for Mobile Access
echo ========================================
echo.
echo Starting ngrok tunnel...
start "Ngrok" cmd /k "ngrok http 5174"
timeout /t 5 /nobreak >nul
echo.
echo ========================================
echo Please do the following:
echo 1. A new window opened with ngrok
echo 2. Look for the "Forwarding" line with https://
echo 3. Copy that HTTPS URL
echo 4. Open it on your mobile device
echo.
echo OR visit: http://localhost:4040
echo ========================================
echo.
echo Your local dashboard is running at: http://localhost:5173
echo.
pause
