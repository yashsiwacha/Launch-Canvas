@echo off
REM Launch Canvas Local Development Startup Script (Windows)

echo.
echo === Launch Canvas Development Environment ===
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Docker is not installed. Please install Docker Desktop first.
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Docker Compose is not installed.
    exit /b 1
)

echo Starting containers...
docker-compose up -d

echo.
echo Waiting for services to start (30 seconds)...
timeout /t 30 /nobreak

echo.
echo === Launch Canvas is ready! ===
echo.
echo Frontend: http://localhost:5173
echo API: http://localhost:8080/api
echo Database: localhost:5432
echo.
echo Demo Credentials:
echo   Email: admin@demo.com
echo   Password: admin123
echo.
echo Commands:
echo   View logs: docker-compose logs -f
echo   Stop services: docker-compose down
echo.
