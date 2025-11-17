@echo off
echo Starting AI Traffic Analysis System...
echo.

:: Start Backend
echo [1/2] Starting Backend Server (Port 7867)...
start "Backend Server" cmd /k "cd /d %~dp0 && cd backend && python main.py"

:: Wait 3 seconds for backend to initialize
timeout /t 3 /nobreak >nul

:: Start Frontend
echo [2/2] Starting Frontend Server (Port 3000)...
start "Frontend Server" cmd /k "cd /d %~dp0 && cd frontend1 && npm run dev"

echo.
echo ========================================
echo System is starting...
echo Backend: http://localhost:7867
echo Frontend: http://localhost:3000
echo ========================================
echo.
echo Press any key to exit this window (servers will keep running)
pause >nul
