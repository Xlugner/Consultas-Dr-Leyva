@echo off
echo.
echo ========================================
echo   Consultas Dr. Leyva - Servidor Web
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js no esta instalado
    echo.
    echo Para usar este servidor necesitas instalar Node.js:
    echo 1. Ve a https://nodejs.org
    echo 2. Descarga e instala la version LTS
    echo 3. Reinicia la terminal y ejecuta este archivo nuevamente
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js detectado
echo 🚀 Iniciando servidor web...
echo.

REM Start the server
node server.js

pause
