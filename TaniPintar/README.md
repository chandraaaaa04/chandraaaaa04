# 🌾 TaniPintar - Smart Farming Application

Aplikasi pertanian pintar berbasis React Native Expo dengan backend Node.js dan PostgreSQL.

## 📱 Fitur Aplikasi

- 🐛 **Pest Alerts** - Sistem peringatan dan manajemen hama tanaman
- 🌤️ **Weather Monitoring** - Monitoring cuaca real-time untuk pertanian
- 🌱 **Fertilizer Calculator** - Kalkulator kebutuhan pupuk dengan history
- 👥 **User Management** - Manajemen data pengguna/petani
- 📊 **Statistics & Analytics** - Statistik dan analisis data pertanian

## 🚀 Quick Start

### Cara Tercepat (5 Menit)

```bash
# 1. Setup database
cd server
./setup-database.sh  # Linux/macOS
# atau
setup-database.bat   # Windows

# 2. Install & start backend
npm install
npm start

# 3. Di terminal baru - Install & start frontend
cd ..
npm install
npm start
```

**Atau gunakan script otomatis:**
```bash
chmod +x start-all.sh
./start-all.sh
```

📖 **Dokumentasi Lengkap:** Lihat [QUICK_START.md](QUICK_START.md) atau [SETUP_GUIDE.md](SETUP_GUIDE.md)

## 📋 Prerequisites

- **Node.js** v18+ ([Download](https://nodejs.org/))
- **PostgreSQL** v12+ ([Download](https://www.postgresql.org/download/))
- **Expo Go** app (untuk testing di smartphone)

## 📁 Struktur Proyek

```
TaniPintar/
├── app/                    # Frontend React Native (Expo)
│   └── (tabs)/            # Tab navigation screens
├── components/            # Reusable components
├── services/              # API services
│   ├── api.js            # REST API client
│   └── weatherService.js # Weather API service
├── server/                # Backend Node.js
│   ├── config/           # Database configuration
│   ├── routes/           # API routes
│   ├── database.sql      # Database schema
│   ├── index.js          # Main server file
│   └── .env              # Environment variables
├── SETUP_GUIDE.md        # Panduan setup lengkap
├── QUICK_START.md        # Panduan quick start
└── API_DOCUMENTATION.md  # Dokumentasi API lengkap
```

## 🗄️ Database Schema

- **users** - Data pengguna/petani
- **pest_alerts** - Data peringatan hama
- **weather_data** - Data cuaca
- **fertilizer_calculations** - History perhitungan pupuk

## 🔌 API Endpoints

### Base URL: `http://localhost:3000/api`

#### Pest Alerts
- `GET /pest-alerts` - Get all alerts
- `POST /pest-alerts` - Create alert
- `PUT /pest-alerts/:id` - Update alert
- `DELETE /pest-alerts/:id` - Delete alert

#### Weather
- `GET /weather` - Get weather data
- `GET /weather/latest/:location` - Get latest weather
- `POST /weather` - Save weather data

#### Fertilizer
- `GET /fertilizer` - Get calculations
- `POST /fertilizer` - Create calculation
- `GET /fertilizer/stats/summary` - Get statistics

#### Users
- `GET /users` - Get all users
- `POST /users` - Create user
- `PUT /users/:id` - Update user

📖 **API Documentation:** Lihat [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

## 🧪 Testing

### Test Backend API
```bash
# Manual test
curl http://localhost:3000/health
curl http://localhost:3000/api/pest-alerts

# Automated test
cd server
./test-api.sh
```

### Test Frontend
```bash
# Web browser
npm run web

# Android emulator
npm run android

# iOS simulator (macOS only)
npm run ios

# Expo Go (smartphone)
npm start
# Scan QR code dengan Expo Go app
```

### Import Postman Collection
Import file: `server/TaniPintar-API.postman_collection.json`

## 🛠️ Development

### Backend Development
```bash
cd server
npm install
npm run dev  # dengan nodemon (auto-reload)
```

### Frontend Development
```bash
npm install
npm start
```

### Database Management
```bash
cd server

# Reset database
npm run db:reset

# Setup database
npm run db:setup
```

## 📝 Environment Variables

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

## 🔧 Troubleshooting

### PostgreSQL tidak jalan
```bash
# Linux
sudo systemctl start postgresql

# macOS
brew services start postgresql
```

### Port sudah dipakai
Edit `server/.env` dan ganti `PORT=3001`

### Tidak bisa connect dari HP
1. Cek IP komputer: `ifconfig` atau `ipconfig`
2. Edit `services/api.js`:
```javascript
const API_BASE_URL = 'http://192.168.1.XXX:3000/api';
```

📖 **Troubleshooting Lengkap:** Lihat [SETUP_GUIDE.md](SETUP_GUIDE.md#troubleshooting)

## 📚 Dokumentasi

- 📖 [QUICK_START.md](QUICK_START.md) - Panduan cepat 5 menit
- 📖 [SETUP_GUIDE.md](SETUP_GUIDE.md) - Panduan setup lengkap
- 📖 [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - Dokumentasi API detail
- 📖 [server/README.md](server/README.md) - Dokumentasi backend

## 🎯 Tech Stack

### Frontend
- React Native
- Expo
- React Navigation
- Axios

### Backend
- Node.js
- Express.js
- PostgreSQL
- pg (node-postgres)

## 👨‍💻 Development Team

TaniPintar Team

## 📄 License

ISC

## 🎉 Getting Started

Untuk memulai development:

1. Clone repository
2. Ikuti [QUICK_START.md](QUICK_START.md)
3. Baca [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
4. Happy coding! 🚀

## 📞 Support

Jika mengalami masalah, periksa:
1. [SETUP_GUIDE.md](SETUP_GUIDE.md) - Troubleshooting section
2. Log error di terminal
3. Pastikan PostgreSQL dan Node.js berjalan

---

**Made with ❤️ for Indonesian Farmers** 🌾
