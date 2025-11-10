# 🚀 TaniPintar - Command Cheatsheet

Quick reference untuk command-command penting TaniPintar.

---

## 📦 Installation

```bash
# Install backend dependencies
cd TaniPintar/server
npm install

# Install frontend dependencies
cd TaniPintar
npm install
```

---

## 🗄️ Database Commands

### Setup Database
```bash
# Linux/macOS - Otomatis
cd server
./setup-database.sh

# Windows
cd server
setup-database.bat

# Manual
psql -U postgres -c "CREATE DATABASE tanipintar;"
psql -U postgres -d tanipintar -f database.sql
```

### Database Operations
```bash
# Login ke database
psql -U postgres -d tanipintar

# List tables
\dt

# View data
SELECT * FROM users;
SELECT * FROM pest_alerts;
SELECT * FROM weather_data;
SELECT * FROM fertilizer_calculations;

# Count records
SELECT COUNT(*) FROM pest_alerts;

# Exit
\q
```

### Reset Database
```bash
cd server
npm run db:reset
```

---

## 🚀 Start Services

### Start All (Otomatis)
```bash
cd TaniPintar
./start-all.sh
```

### Start Backend
```bash
cd server
npm start              # Production
npm run dev            # Development (with nodemon)
```

### Start Frontend
```bash
cd TaniPintar
npm start              # Start Expo
npm run web            # Web browser
npm run android        # Android emulator
npm run ios            # iOS simulator
```

---

## 🧪 Testing Commands

### Test Backend
```bash
# Health check
curl http://localhost:3000/health

# Test API
curl http://localhost:3000/api/pest-alerts
curl http://localhost:3000/api/weather
curl http://localhost:3000/api/fertilizer
curl http://localhost:3000/api/users

# Automated test
cd server
./test-api.sh
```

### Test Frontend
```bash
# Clear cache
npm start -- --clear

# Reset project
npm run reset-project
```

---

## 🔌 API Testing (cURL)

### Pest Alerts
```bash
# GET all
curl http://localhost:3000/api/pest-alerts

# GET by ID
curl http://localhost:3000/api/pest-alerts/1

# GET with filter
curl "http://localhost:3000/api/pest-alerts?status=active"
curl "http://localhost:3000/api/pest-alerts?location=Wara"

# POST create
curl -X POST http://localhost:3000/api/pest-alerts \
  -H "Content-Type: application/json" \
  -d '{"pest_name":"Test","location":"Palopo","severity":"high"}'

# PUT update
curl -X PUT http://localhost:3000/api/pest-alerts/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"resolved"}'

# DELETE
curl -X DELETE http://localhost:3000/api/pest-alerts/1

# GET statistics
curl http://localhost:3000/api/pest-alerts/stats/summary
```

### Weather
```bash
# GET all
curl http://localhost:3000/api/weather

# GET latest by location
curl http://localhost:3000/api/weather/latest/Palopo

# POST save
curl -X POST http://localhost:3000/api/weather \
  -H "Content-Type: application/json" \
  -d '{"location":"Palopo","temperature":29.5,"humidity":75}'

# GET statistics
curl "http://localhost:3000/api/weather/stats/Palopo?days=7"
```

### Fertilizer
```bash
# GET all
curl http://localhost:3000/api/fertilizer

# GET by ID
curl http://localhost:3000/api/fertilizer/1

# POST create
curl -X POST http://localhost:3000/api/fertilizer \
  -H "Content-Type: application/json" \
  -d '{"land_area":1000,"crop_type":"Padi","total_cost":1500000}'

# GET statistics
curl http://localhost:3000/api/fertilizer/stats/summary
```

### Users
```bash
# GET all
curl http://localhost:3000/api/users

# GET by ID
curl http://localhost:3000/api/users/1

# POST create
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com"}'
```

---

## 🔧 Troubleshooting Commands

### PostgreSQL
```bash
# Check if running
pg_isready

# Start PostgreSQL
sudo systemctl start postgresql      # Linux
brew services start postgresql       # macOS

# Stop PostgreSQL
sudo systemctl stop postgresql       # Linux
brew services stop postgresql        # macOS

# Restart PostgreSQL
sudo systemctl restart postgresql    # Linux
brew services restart postgresql     # macOS

# Check status
sudo systemctl status postgresql     # Linux
brew services list                   # macOS
```

### Port Issues
```bash
# Check port 3000
lsof -i :3000                       # Linux/macOS
netstat -ano | findstr :3000        # Windows

# Kill process
kill -9 <PID>                       # Linux/macOS
taskkill /PID <PID> /F              # Windows
```

### Node.js
```bash
# Check Node version
node --version

# Check npm version
npm --version

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Expo
```bash
# Clear Expo cache
expo start -c

# Clear all cache
npm start -- --clear

# Reset Metro bundler
rm -rf .expo
npm start
```

---

## 📝 Git Commands (Optional)

```bash
# Initialize git
git init

# Add files
git add .

# Commit
git commit -m "Initial commit"

# Check status
git status

# View changes
git diff
```

---

## 🔍 Useful Commands

### Check Logs
```bash
# Backend logs
cd server
npm start

# Frontend logs
cd TaniPintar
npm start
```

### Environment
```bash
# Edit backend .env
cd server
nano .env

# Edit frontend .env
cd TaniPintar
nano .env
```

### File Permissions
```bash
# Make scripts executable
chmod +x start-all.sh
chmod +x server/setup-database.sh
chmod +x server/test-api.sh
```

### Network
```bash
# Get IP address
ifconfig                            # Linux/macOS
ipconfig                            # Windows
ip addr show                        # Linux

# Test connection
ping localhost
curl http://localhost:3000/health
```

---

## 📊 Database Queries

### Useful SQL Queries
```sql
-- Count all records
SELECT 
  (SELECT COUNT(*) FROM users) as users,
  (SELECT COUNT(*) FROM pest_alerts) as pest_alerts,
  (SELECT COUNT(*) FROM weather_data) as weather_data,
  (SELECT COUNT(*) FROM fertilizer_calculations) as fertilizer;

-- Active pest alerts
SELECT * FROM pest_alerts WHERE status = 'active';

-- Recent weather data
SELECT * FROM weather_data ORDER BY recorded_at DESC LIMIT 5;

-- Fertilizer by crop type
SELECT crop_type, COUNT(*), SUM(total_cost) 
FROM fertilizer_calculations 
GROUP BY crop_type;

-- Users with their alerts
SELECT u.name, COUNT(pa.id) as alert_count
FROM users u
LEFT JOIN pest_alerts pa ON u.id = pa.reported_by
GROUP BY u.name;
```

---

## 🎯 Quick Actions

### Full Reset
```bash
# Reset everything
cd TaniPintar/server
./setup-database.sh
rm -rf node_modules
npm install
cd ..
rm -rf node_modules
npm install
```

### Quick Test
```bash
# Test backend
curl http://localhost:3000/health

# Test database
psql -U postgres -d tanipintar -c "SELECT COUNT(*) FROM users;"

# Test frontend
npm run web
```

### Production Build
```bash
# Backend
cd server
npm start

# Frontend
cd TaniPintar
npm run build  # if configured
```

---

## 📱 Expo Commands

```bash
# Start with options
npm start                           # Normal start
npm start -- --clear                # Clear cache
npm start -- --tunnel               # Use tunnel
npm start -- --localhost            # Force localhost

# Platform specific
npm run web                         # Web browser
npm run android                     # Android
npm run ios                         # iOS

# QR code
# Scan dengan Expo Go app di smartphone
```

---

## 🔐 Environment Variables

### Backend (.env)
```env
PORT=3000
DB_USER=postgres
DB_HOST=localhost
DB_NAME=tanipintar
DB_PASSWORD=your_password
DB_PORT=5432
```

### Frontend (.env)
```env
EXPO_PUBLIC_WEATHER_API_KEY=your_api_key
```

---

## 📚 Documentation Links

- **Setup Guide:** [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **Quick Start:** [QUICK_START.md](QUICK_START.md)
- **API Docs:** [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- **Backend:** [server/README.md](server/README.md)
- **Summary:** [RINGKASAN_PROYEK.md](RINGKASAN_PROYEK.md)

---

## 🎉 One-Liner Commands

```bash
# Setup & start everything
cd TaniPintar/server && ./setup-database.sh && npm install && npm start &
cd .. && npm install && npm start

# Quick test all endpoints
curl http://localhost:3000/health && \
curl http://localhost:3000/api/pest-alerts && \
curl http://localhost:3000/api/weather && \
curl http://localhost:3000/api/fertilizer && \
curl http://localhost:3000/api/users

# Reset database
psql -U postgres -c "DROP DATABASE IF EXISTS tanipintar;" && \
psql -U postgres -c "CREATE DATABASE tanipintar;" && \
psql -U postgres -d tanipintar -f server/database.sql
```

---

**Pro Tip:** Bookmark halaman ini untuk referensi cepat! 🔖

**Happy Coding! 🚀**
