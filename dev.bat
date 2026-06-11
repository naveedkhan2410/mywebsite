dev @echo off
set NODE_DIR=C:\Users\naveed.khan\Downloads\node-v24.15.0-win-x64
set PATH=%NODE_DIR%;%PATH%

cd /d "%~dp0"

echo.
echo  Stopping any old dev servers on ports 3000-3002...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3000 " ^| findstr LISTENING') do taskkill /F /PID %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3001 " ^| findstr LISTENING') do taskkill /F /PID %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3002 " ^| findstr LISTENING') do taskkill /F /PID %%a >nul 2>&1

echo.
echo  Starting portfolio site...
echo  First load takes 30-60 seconds while Next.js compiles.
echo  You will see a loading spinner - please wait.
echo  Then open: http://localhost:3000
echo.

call "%NODE_DIR%\npm.cmd" run dev
