#!/bin/bash

# TaniPintar Database Setup Script
# This script sets up PostgreSQL database for TaniPintar application

echo "╔═══════════════════════════════════════╗"
echo "║  🌾 TaniPintar Database Setup 🌾     ║"
echo "╚═══════════════════════════════════════╝"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Database configuration
DB_NAME="tanipintar"
DB_USER="postgres"

echo "📋 Database Configuration:"
echo "   Database Name: $DB_NAME"
echo "   Database User: $DB_USER"
echo ""

# Check if PostgreSQL is installed
echo "🔍 Checking PostgreSQL installation..."
if ! command -v psql &> /dev/null; then
    echo -e "${RED}❌ PostgreSQL is not installed!${NC}"
    echo "Please install PostgreSQL first:"
    echo "  - Ubuntu/Debian: sudo apt-get install postgresql postgresql-contrib"
    echo "  - CentOS/RHEL: sudo yum install postgresql-server postgresql-contrib"
    echo "  - macOS: brew install postgresql"
    exit 1
fi

echo -e "${GREEN}✅ PostgreSQL is installed${NC}"
echo ""

# Check if PostgreSQL service is running
echo "🔍 Checking PostgreSQL service..."
if ! pg_isready -q; then
    echo -e "${YELLOW}⚠️  PostgreSQL service is not running${NC}"
    echo "Starting PostgreSQL service..."
    
    # Try to start PostgreSQL based on the system
    if command -v systemctl &> /dev/null; then
        sudo systemctl start postgresql
    elif command -v service &> /dev/null; then
        sudo service postgresql start
    else
        echo -e "${RED}❌ Could not start PostgreSQL service${NC}"
        echo "Please start PostgreSQL manually"
        exit 1
    fi
fi

echo -e "${GREEN}✅ PostgreSQL service is running${NC}"
echo ""

# Drop existing database if exists
echo "🗑️  Dropping existing database (if exists)..."
sudo -u postgres psql -c "DROP DATABASE IF EXISTS $DB_NAME;" 2>/dev/null

# Create database
echo "📦 Creating database '$DB_NAME'..."
sudo -u postgres psql -c "CREATE DATABASE $DB_NAME;" 2>/dev/null

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Database created successfully${NC}"
else
    echo -e "${RED}❌ Failed to create database${NC}"
    exit 1
fi

# Run SQL schema
echo ""
echo "📝 Running database schema..."
sudo -u postgres psql -d $DB_NAME -f database.sql

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Database schema created successfully${NC}"
else
    echo -e "${RED}❌ Failed to create database schema${NC}"
    exit 1
fi

# Verify tables
echo ""
echo "🔍 Verifying database tables..."
TABLE_COUNT=$(sudo -u postgres psql -d $DB_NAME -t -c "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public';")

echo "   Tables created: $TABLE_COUNT"

# Show table list
echo ""
echo "📊 Database Tables:"
sudo -u postgres psql -d $DB_NAME -c "\dt"

# Show sample data count
echo ""
echo "📈 Sample Data Count:"
sudo -u postgres psql -d $DB_NAME -c "SELECT 'users' as table_name, COUNT(*) as count FROM users
UNION ALL SELECT 'pest_alerts', COUNT(*) FROM pest_alerts
UNION ALL SELECT 'weather_data', COUNT(*) FROM weather_data
UNION ALL SELECT 'fertilizer_calculations', COUNT(*) FROM fertilizer_calculations;"

echo ""
echo -e "${GREEN}╔═══════════════════════════════════════╗${NC}"
echo -e "${GREEN}║     ✅ Setup Complete! ✅            ║${NC}"
echo -e "${GREEN}╚═══════════════════════════════════════╝${NC}"
echo ""
echo "🎉 Database setup completed successfully!"
echo ""
echo "📝 Next steps:"
echo "   1. Install dependencies: npm install"
echo "   2. Configure .env file if needed"
echo "   3. Start the server: npm start"
echo ""
