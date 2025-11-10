# 🌾 TaniPintar - Panduan Setup Lengkap

Panduan lengkap untuk menjalankan aplikasi TaniPintar (React Native Expo + Node.js + PostgreSQL)

## 📋 Daftar Isi
1. [Persyaratan Sistem](#persyaratan-sistem)
2. [Instalasi PostgreSQL](#instalasi-postgresql)
3. [Setup Database](#setup-database)
4. [Setup Backend Server](#setup-backend-server)
5. [Setup Frontend (Expo)](#setup-frontend-expo)
6. [Menjalankan Aplikasi](#menjalankan-aplikasi)
7. [Testing API](#testing-api)
8. [Troubleshooting](#troubleshooting)

---

## 🖥️ Persyaratan Sistem

### Software yang Dibutuhkan:
- **Node.js** (v18 atau lebih baru) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12 atau lebih baru) - [Download](https://www.postgresql.org/download/)
- **npm** atau **yarn** (sudah termasuk dengan Node.js)
- **Git** (opsional) - [Download](https://git-scm.com/)

### Untuk Testing Mobile:
- **Expo Go App** di smartphone (Android/iOS)
- Atau **Android Studio** / **Xcode** untuk emulator

---

## 🐘 Instalasi PostgreSQL

### Windows:
1. Download PostgreSQL dari https://www.postgresql.org/download/windows/
2. Jalankan installer dan ikuti wizard
3. Catat password untuk user `postgres` yang Anda buat
4. Pastikan PostgreSQL service berjalan

### macOS:
```bash
# Menggunakan Homebrew
brew install postgresql@15
brew services start postgresql@15
```

### Linux (Ubuntu/Debian):
```bash
# Update package list
sudo apt update

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Check status
sudo systemctl status postgresql
```

### Linux (CentOS/RHEL/Amazon Linux):
```bash
# Install PostgreSQL
sudo yum install postgresql-server postgresql-contrib

# Initialize database
sudo postgresql-setup initdb

# Start service
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### Verifikasi Instalasi:
```bash
# Check PostgreSQL version
psql --version

# Check if service is running
pg_isready
```

---

## 🗄️ Setup Database

### Metode 1: Menggunakan Script Otomatis (Linux/macOS)

```bash
# Masuk ke folder server
cd TaniPintar/server

# Berikan permission execute ke script
chmod +x setup-database.sh

# Jalankan script setup
./setup-database.sh
```

### Metode 2: Manual Setup

#### Step 1: Buat Database
```bash
# Login sebagai postgres user
sudo -u postgres psql

# Atau di Windows (buka Command Prompt as Administrator):
psql -U postgres
```

#### Step 2: Jalankan SQL Commands
```sql
-- Buat database baru
CREATE DATABASE tanipintar;

-- Keluar dari psql
\q
```

#### Step 3: Import Schema
```bash
# Linux/macOS
sudo -u postgres psql -d tanipintar -f database.sql

# Windows
psql -U postgres -d tanipintar -f database.sql
```

#### Step 4: Verifikasi Database
```bash
# Login ke database
sudo -u postgres psql -d tanipintar

# Atau Windows:
psql -U postgres -d tanipintar
```

```sql
-- Lihat daftar tabel
\dt

-- Lihat data sample
SELECT * FROM users;
SELECT * FROM pest_alerts;
SELECT * FROM weather_data;
SELECT * FROM fertilizer_calculations;

-- Keluar
\q
```

---

## 🚀 Setup Backend Server

### Step 1: Install Dependencies
```bash
# Masuk ke folder server
cd TaniPintar/server

# Install dependencies
npm install
```

### Step 2: Konfigurasi Environment
```bash
# File .env sudah ada, edit jika perlu
nano .env
```

Isi file `.env`:
```env
# Server Configuration
PORT=3000

# Database Configuration
DB_USER=postgres
DB_HOST=localhost
DB_NAME=tanipintar
DB_PASSWORD=postgres
DB_PORT=5432

# API Configuration
API_VERSION=v1
```

**⚠️ PENTING:** Ganti `DB_PASSWORD` dengan password PostgreSQL Anda!

### Step 3: Test Koneksi Database
```bash
# Jalankan server
npm start
```

Jika berhasil, Anda akan melihat:
```
╔═══════════════════════════════════════╗
║   🌾 TaniPintar API Server 🌾        ║
╚═══════════════════════════════════════╝
  
✅ Server running on port 3000
✅ Connected to PostgreSQL database
```

---

## 📱 Setup Frontend (Expo)

### Step 1: Install Dependencies
```bash
# Kembali ke root folder TaniPintar
cd ..

# Install dependencies
npm install
```

### Step 2: Konfigurasi API URL

Edit file yang menggunakan API (jika ada) untuk mengarah ke backend:
```javascript
// Contoh: services/api.js
const API_URL = 'http://localhost:3000/api';
```

**Untuk Testing di Device Fisik:**
Ganti `localhost` dengan IP address komputer Anda:
```javascript
const API_URL = 'http://192.168.1.100:3000/api';
```

Cara cek IP address:
```bash
# Windows
ipconfig

# Linux/macOS
ifconfig
# atau
ip addr show
```

---

## 🎮 Menjalankan Aplikasi

### Terminal 1: Jalankan Backend Server
```bash
cd TaniPintar/server
npm start
```

Server akan berjalan di: `http://localhost:3000`

### Terminal 2: Jalankan Frontend Expo
```bash
cd TaniPintar
npm start
```

Atau gunakan command spesifik:
```bash
# Untuk web browser
npm run web

# Untuk Android emulator
npm run android

# Untuk iOS simulator (macOS only)
npm run ios
```

### Menggunakan Expo Go (Smartphone)

1. Install **Expo Go** dari Play Store (Android) atau App Store (iOS)
2. Scan QR code yang muncul di terminal
3. Aplikasi akan terbuka di smartphone Anda

**⚠️ Catatan:** Pastikan smartphone dan komputer terhubung ke WiFi yang sama!

---

## 🧪 Testing API

### Menggunakan Browser
Buka browser dan akses:
```
http://localhost:3000
http://localhost:3000/health
http://localhost:3000/api/pest-alerts
http://localhost:3000/api/weather
http://localhost:3000/api/fertilizer
http://localhost:3000/api/users
```

### Menggunakan cURL

#### 1. Get All Pest Alerts
```bash
curl http://localhost:3000/api/pest-alerts
```

#### 2. Get Pest Alert by ID
```bash
curl http://localhost:3000/api/pest-alerts/1
```

#### 3. Create New Pest Alert
```bash
curl -X POST http://localhost:3000/api/pest-alerts \
  -H "Content-Type: application/json" \
  -d '{
    "pest_name": "Hama Baru",
    "location": "Palopo",
    "description": "Deskripsi hama",
    "severity": "high",
    "reported_by": 1
  }'
```

#### 4. Update Pest Alert
```bash
curl -X PUT http://localhost:3000/api/pest-alerts/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "resolved"
  }'
```

#### 5. Delete Pest Alert
```bash
curl -X DELETE http://localhost:3000/api/pest-alerts/1
```

#### 6. Get Weather Data
```bash
curl http://localhost:3000/api/weather
curl http://localhost:3000/api/weather/latest/Palopo
```

#### 7. Get Fertilizer Calculations
```bash
curl http://localhost:3000/api/fertilizer
curl http://localhost:3000/api/fertilizer/stats/summary
```

#### 8. Get Users
```bash
curl http://localhost:3000/api/users
```

### Menggunakan Postman

1. Download Postman: https://www.postman.com/downloads/
2. Import collection atau buat request manual
3. Base URL: `http://localhost:3000/api`

---

## 🔧 Troubleshooting

### Problem 1: PostgreSQL Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Solusi:**
```bash
# Check if PostgreSQL is running
pg_isready

# Start PostgreSQL
# Linux:
sudo systemctl start postgresql

# macOS:
brew services start postgresql

# Windows: Start dari Services
```

### Problem 2: Database Does Not Exist
```
Error: database "tanipintar" does not exist
```

**Solusi:**
```bash
# Buat database
sudo -u postgres psql -c "CREATE DATABASE tanipintar;"

# Import schema
sudo -u postgres psql -d tanipintar -f server/database.sql
```

### Problem 3: Authentication Failed
```
Error: password authentication failed for user "postgres"
```

**Solusi:**
1. Edit file `.env` di folder `server/`
2. Ganti `DB_PASSWORD` dengan password PostgreSQL yang benar
3. Restart server

### Problem 4: Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solusi:**
```bash
# Cari process yang menggunakan port 3000
# Linux/macOS:
lsof -i :3000

# Windows:
netstat -ano | findstr :3000

# Kill process atau ganti PORT di .env
```

### Problem 5: Expo Cannot Connect to Metro
```
Error: Unable to resolve module
```

**Solusi:**
```bash
# Clear cache
npm start -- --clear

# Atau
expo start -c

# Reinstall dependencies
rm -rf node_modules
npm install
```

### Problem 6: Cannot Connect from Phone
**Solusi:**
1. Pastikan phone dan komputer di WiFi yang sama
2. Ganti `localhost` dengan IP address komputer
3. Disable firewall sementara
4. Gunakan tunnel: `expo start --tunnel`

---

## 📚 API Endpoints Reference

### Pest Alerts
- `GET /api/pest-alerts` - Get all alerts
- `GET /api/pest-alerts/:id` - Get alert by ID
- `POST /api/pest-alerts` - Create new alert
- `PUT /api/pest-alerts/:id` - Update alert
- `DELETE /api/pest-alerts/:id` - Delete alert
- `GET /api/pest-alerts/stats/summary` - Get statistics

### Weather
- `GET /api/weather` - Get all weather data
- `GET /api/weather/latest/:location` - Get latest weather
- `POST /api/weather` - Save weather data
- `GET /api/weather/stats/:location` - Get weather statistics

### Fertilizer
- `GET /api/fertilizer` - Get all calculations
- `GET /api/fertilizer/:id` - Get calculation by ID
- `POST /api/fertilizer` - Create calculation
- `PUT /api/fertilizer/:id` - Update calculation
- `DELETE /api/fertilizer/:id` - Delete calculation
- `GET /api/fertilizer/stats/summary` - Get statistics

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

---

## 🎯 Quick Start Commands

```bash
# Setup lengkap dari awal
cd TaniPintar/server
./setup-database.sh
npm install
npm start

# Di terminal baru
cd TaniPintar
npm install
npm start
```

---

## 📞 Support

Jika mengalami masalah:
1. Periksa log error di terminal
2. Pastikan semua service berjalan (PostgreSQL, Node.js)
3. Periksa konfigurasi di file `.env`
4. Restart semua service

---

## 🎉 Selamat!

Aplikasi TaniPintar Anda sekarang sudah berjalan!

**Backend:** http://localhost:3000
**Frontend:** Expo Metro Bundler

Happy Coding! 🚀🌾
