# 🚀 Quick Start - TaniPintar

Panduan cepat untuk menjalankan TaniPintar dalam 5 menit!

## ⚡ Prerequisites

Pastikan sudah terinstall:
- ✅ Node.js (v18+)
- ✅ PostgreSQL (v12+)
- ✅ npm atau yarn

## 📦 Instalasi Cepat

### 1️⃣ Setup Database (1 menit)

```bash
# Linux/macOS - Otomatis
cd TaniPintar/server
chmod +x setup-database.sh
./setup-database.sh
```

**Atau Manual:**
```bash
# Buat database
sudo -u postgres psql -c "CREATE DATABASE tanipintar;"

# Import schema
sudo -u postgres psql -d tanipintar -f server/database.sql
```

**Windows:**
```cmd
psql -U postgres -c "CREATE DATABASE tanipintar;"
psql -U postgres -d tanipintar -f server/database.sql
```

### 2️⃣ Setup Backend (1 menit)

```bash
cd TaniPintar/server

# Install dependencies
npm install

# Edit .env jika perlu (ganti password PostgreSQL)
nano .env

# Start server
npm start
```

✅ Server berjalan di: **http://localhost:3000**

### 3️⃣ Setup Frontend (1 menit)

```bash
# Terminal baru
cd TaniPintar

# Install dependencies
npm install

# Start Expo
npm start
```

✅ Expo Metro Bundler akan terbuka!

## 🎯 Testing

### Test Backend API
```bash
# Test health check
curl http://localhost:3000/health

# Test pest alerts
curl http://localhost:3000/api/pest-alerts

# Atau jalankan test script
cd server
chmod +x test-api.sh
./test-api.sh
```

### Test Frontend
1. Scan QR code dengan **Expo Go** app
2. Atau tekan `w` untuk buka di browser
3. Atau tekan `a` untuk Android emulator

## 🔧 Troubleshooting Cepat

### PostgreSQL tidak jalan?
```bash
# Linux
sudo systemctl start postgresql

# macOS
brew services start postgresql
```

### Port 3000 sudah dipakai?
Edit `server/.env`:
```env
PORT=3001
```

### Tidak bisa connect dari HP?
1. Cek IP komputer: `ifconfig` atau `ipconfig`
2. Edit `services/api.js`:
```javascript
const API_BASE_URL = 'http://192.168.1.XXX:3000/api';
```

## 📚 Dokumentasi Lengkap

Lihat **SETUP_GUIDE.md** untuk dokumentasi lengkap!

## 🎉 Done!

Aplikasi TaniPintar sudah berjalan!

**Backend:** http://localhost:3000
**Frontend:** Expo Metro Bundler

Happy Coding! 🌾
