@echo off
REM TaniPintar Database Setup Script for Windows
REM This script sets up PostgreSQL database for TaniPintar application

echo ========================================
echo   TaniPintar Database Setup (Windows)
echo ========================================
echo.

REM Database configuration
set DB_NAME=tanipintar
set DB_USER=postgres

echo Database Configuration:
echo   Database Name: %DB_NAME%
echo   Database User: %DB_USER%
echo.

REM Check if PostgreSQL is installed
echo Checking PostgreSQL installation...
where psql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] PostgreSQL is not installed or not in PATH!
    echo Please install PostgreSQL first from:
    echo https://www.postgresql.org/download/windows/
    pause
    exit /b 1
)

echo [OK] PostgreSQL is installed
echo.

REM Drop existing database if exists
echo Dropping existing database if exists...
psql -U %DB_USER% -c "DROP DATABASE IF EXISTS %DB_NAME%;" 2>nul

REM Create database
echo Creating database '%DB_NAME%'...
psql -U %DB_USER% -c "CREATE DATABASE %DB_NAME%;"

if %ERRORLEVEL% EQU 0 (
    echo [OK] Database created successfully
) else (
    echo [ERROR] Failed to create database
    pause
    exit /b 1
)

REM Run SQL schema
echo.
echo Running database schema...
psql -U %DB_USER% -d %DB_NAME% -f database.sql

if %ERRORLEVEL% EQU 0 (
    echo [OK] Database schema created successfully
) else (
    echo [ERROR] Failed to create database schema
    pause
    exit /b 1
)

REM Verify tables
echo.
echo Verifying database tables...
psql -U %DB_USER% -d %DB_NAME% -c "\dt"

REM Show sample data count
echo.
echo Sample Data Count:
psql -U %DB_USER% -d %DB_NAME% -c "SELECT 'users' as table_name, COUNT(*) as count FROM users UNION ALL SELECT 'pest_alerts', COUNT(*) FROM pest_alerts UNION ALL SELECT 'weather_data', COUNT(*) FROM weather_data UNION ALL SELECT 'fertilizer_calculations', COUNT(*) FROM fertilizer_calculations;"

echo.
echo ========================================
echo      Setup Complete!
echo ========================================
echo.
echo Database setup completed successfully!
echo.
echo Next steps:
echo   1. Install dependencies: npm install
echo   2. Configure .env file if needed
echo   3. Start the server: npm start
echo.
pause
