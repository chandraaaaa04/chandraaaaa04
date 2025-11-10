# 🌾 TaniPintar Backend API

Backend REST API untuk aplikasi TaniPintar menggunakan Node.js, Express, dan PostgreSQL.

## 📁 Struktur Folder

```
server/
├── config/
│   └── database.js          # Konfigurasi koneksi database
├── routes/
│   ├── pestAlerts.js        # Routes untuk pest alerts
│   ├── weather.js           # Routes untuk weather data
│   ├── fertilizer.js        # Routes untuk fertilizer calculations
│   └── users.js             # Routes untuk users
├── .env                     # Environment variables
├── database.sql             # Database schema dan sample data
├── index.js                 # Main server file
├── package.json             # Dependencies
├── setup-database.sh        # Script setup database (Linux/macOS)
├── test-api.sh              # Script testing API
└── TaniPintar-API.postman_collection.json  # Postman collection
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
```bash
# Linux/macOS
./setup-database.sh

# Windows
psql -U postgres -c "CREATE DATABASE tanipintar;"
psql -U postgres -d tanipintar -f database.sql
```

### 3. Configure Environment
Edit `.env` file:
```env
PORT=3000
DB_USER=postgres
DB_HOST=localhost
DB_NAME=tanipintar
DB_PASSWORD=your_password_here
DB_PORT=5432
```

### 4. Start Server
```bash
npm start
```

Server akan berjalan di: `http://localhost:3000`

## 📚 API Endpoints

### Health Check
- `GET /health` - Check server and database status

### Pest Alerts
- `GET /api/pest-alerts` - Get all pest alerts
- `GET /api/pest-alerts/:id` - Get pest alert by ID
- `POST /api/pest-alerts` - Create new pest alert
- `PUT /api/pest-alerts/:id` - Update pest alert
- `DELETE /api/pest-alerts/:id` - Delete pest alert
- `GET /api/pest-alerts/stats/summary` - Get statistics

### Weather
- `GET /api/weather` - Get all weather data
- `GET /api/weather/latest/:location` - Get latest weather by location
- `POST /api/weather` - Save weather data
- `GET /api/weather/stats/:location` - Get weather statistics

### Fertilizer
- `GET /api/fertilizer` - Get all calculations
- `GET /api/fertilizer/:id` - Get calculation by ID
- `POST /api/fertilizer` - Create new calculation
- `PUT /api/fertilizer/:id` - Update calculation
- `DELETE /api/fertilizer/:id` - Delete calculation
- `GET /api/fertilizer/stats/summary` - Get statistics

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## 🧪 Testing

### Using cURL
```bash
# Health check
curl http://localhost:3000/health

# Get all pest alerts
curl http://localhost:3000/api/pest-alerts

# Create pest alert
curl -X POST http://localhost:3000/api/pest-alerts \
  -H "Content-Type: application/json" \
  -d '{"pest_name":"Test","location":"Palopo","severity":"high"}'
```

### Using Test Script
```bash
chmod +x test-api.sh
./test-api.sh
```

### Using Postman
Import file: `TaniPintar-API.postman_collection.json`

## 🗄️ Database Schema

### Tables
- **users** - User information
- **pest_alerts** - Pest alert records
- **weather_data** - Weather information
- **fertilizer_calculations** - Fertilizer calculation history

### Sample Data
Database sudah include sample data untuk testing.

## 🔧 Development

### Install with Dev Dependencies
```bash
npm install
```

### Run with Nodemon (auto-reload)
```bash
npm run dev
```

### Database Commands
```bash
# Reset database
npm run db:reset

# Setup database
npm run db:setup
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| DB_USER | Database user | postgres |
| DB_HOST | Database host | localhost |
| DB_NAME | Database name | tanipintar |
| DB_PASSWORD | Database password | postgres |
| DB_PORT | Database port | 5432 |

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL status
pg_isready

# Start PostgreSQL
sudo systemctl start postgresql  # Linux
brew services start postgresql   # macOS
```

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000  # Linux/macOS
netstat -ano | findstr :3000  # Windows

# Kill process or change PORT in .env
```

## 📄 License

ISC

## 👨‍💻 Author

TaniPintar Team
