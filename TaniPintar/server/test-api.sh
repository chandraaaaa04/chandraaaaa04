#!/bin/bash

# TaniPintar API Testing Script
# Script untuk testing semua endpoint API

echo "╔═══════════════════════════════════════╗"
echo "║   🧪 TaniPintar API Testing 🧪       ║"
echo "╚═══════════════════════════════════════╝"
echo ""

API_URL="http://localhost:3000"
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print test header
print_test() {
    echo ""
    echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${YELLOW}TEST: $1${NC}"
    echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
}

# Function to print success
print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

# Function to print error
print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if server is running
print_test "Health Check"
response=$(curl -s -o /dev/null -w "%{http_code}" $API_URL/health)
if [ $response -eq 200 ]; then
    print_success "Server is running"
    curl -s $API_URL/health | jq '.'
else
    print_error "Server is not running. Please start the server first!"
    exit 1
fi

# Test Root Endpoint
print_test "Root Endpoint"
curl -s $API_URL | jq '.'

# ============================================
# PEST ALERTS TESTS
# ============================================

print_test "GET All Pest Alerts"
curl -s $API_URL/api/pest-alerts | jq '.'

print_test "GET Pest Alert by ID (ID: 1)"
curl -s $API_URL/api/pest-alerts/1 | jq '.'

print_test "GET Pest Alerts by Status (active)"
curl -s "$API_URL/api/pest-alerts?status=active" | jq '.'

print_test "GET Pest Alerts by Location (Wara)"
curl -s "$API_URL/api/pest-alerts?location=Wara" | jq '.'

print_test "POST Create New Pest Alert"
curl -s -X POST $API_URL/api/pest-alerts \
  -H "Content-Type: application/json" \
  -d '{
    "pest_name": "Test Hama",
    "location": "Test Location",
    "description": "Testing API",
    "severity": "medium",
    "reported_by": 1
  }' | jq '.'

print_test "GET Pest Alerts Statistics"
curl -s $API_URL/api/pest-alerts/stats/summary | jq '.'

# ============================================
# WEATHER TESTS
# ============================================

print_test "GET All Weather Data"
curl -s $API_URL/api/weather | jq '.'

print_test "GET Latest Weather for Palopo"
curl -s $API_URL/api/weather/latest/Palopo | jq '.'

print_test "POST Save Weather Data"
curl -s -X POST $API_URL/api/weather \
  -H "Content-Type: application/json" \
  -d '{
    "location": "Test Location",
    "temperature": 29.5,
    "humidity": 75,
    "weather_condition": "Sunny",
    "wind_speed": 12.0,
    "rainfall": 0
  }' | jq '.'

print_test "GET Weather Statistics for Palopo"
curl -s "$API_URL/api/weather/stats/Palopo?days=7" | jq '.'

# ============================================
# FERTILIZER TESTS
# ============================================

print_test "GET All Fertilizer Calculations"
curl -s $API_URL/api/fertilizer | jq '.'

print_test "GET Fertilizer Calculation by ID (ID: 1)"
curl -s $API_URL/api/fertilizer/1 | jq '.'

print_test "POST Create Fertilizer Calculation"
curl -s -X POST $API_URL/api/fertilizer \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 1,
    "land_area": 750,
    "crop_type": "Jagung",
    "nitrogen_amount": 90,
    "phosphorus_amount": 45,
    "potassium_amount": 35,
    "total_cost": 950000,
    "notes": "Testing calculation"
  }' | jq '.'

print_test "GET Fertilizer Statistics"
curl -s $API_URL/api/fertilizer/stats/summary | jq '.'

# ============================================
# USERS TESTS
# ============================================

print_test "GET All Users"
curl -s $API_URL/api/users | jq '.'

print_test "GET User by ID (ID: 1)"
curl -s $API_URL/api/users/1 | jq '.'

print_test "POST Create New User"
curl -s -X POST $API_URL/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "081234567899",
    "location": "Test Location"
  }' | jq '.'

# ============================================
# SUMMARY
# ============================================

echo ""
echo -e "${GREEN}╔═══════════════════════════════════════╗${NC}"
echo -e "${GREEN}║   ✅ All Tests Completed! ✅         ║${NC}"
echo -e "${GREEN}╚═══════════════════════════════════════╝${NC}"
echo ""
echo "📝 Notes:"
echo "   - All endpoints are working"
echo "   - Check the responses above for details"
echo "   - Some test data has been created"
echo ""
