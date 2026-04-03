@echo off
:: ClientFlow — Local development server (Windows)

set PORT=5000
set URL=http://localhost:%PORT%

echo.
echo   ClientFlow Agency — Local Server
echo   ================================
echo   Starting on %URL%
echo   Press Ctrl+C to stop.
echo.

:: Open browser after a short delay
start "" /B cmd /C "timeout /T 2 /NOBREAK >nul && start %URL%"

:: Try Python 3 first, then Python 2
where python >nul 2>&1
if %ERRORLEVEL% EQU 0 (
  python -m http.server %PORT%
) else (
  where python3 >nul 2>&1
  if %ERRORLEVEL% EQU 0 (
    python3 -m http.server %PORT%
  ) else (
    echo Python not found. Please install Python from https://python.org
    echo Make sure to check "Add Python to PATH" during installation.
    pause
    exit /B 1
  )
)
