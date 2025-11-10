# 📖 TaniPintar API Documentation

Dokumentasi lengkap untuk TaniPintar REST API.

**Base URL:** `http://localhost:3000/api`

---

## 📑 Table of Contents

1. [Authentication](#authentication)
2. [Response Format](#response-format)
3. [Error Handling](#error-handling)
4. [Pest Alerts API](#pest-alerts-api)
5. [Weather API](#weather-api)
6. [Fertilizer API](#fertilizer-api)
7. [Users API](#users-api)

---

## 🔐 Authentication

Saat ini API tidak menggunakan authentication. Untuk production, disarankan menambahkan JWT atau API Key authentication.

---

## 📦 Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional success message"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information"
}
```

---

## ❌ Error Handling

### HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Duplicate resource |
| 500 | Internal Server Error |

---

## 🐛 Pest Alerts API

### 1. Get All Pest Alerts

**Endpoint:** `GET /api/pest-alerts`

**Query Parameters:**
- `status` (optional) - Filter by status: `active` or `resolved`
- `location` (optional) - Filter by location (case-insensitive)

**Example Request:**
```bash
curl http://localhost:3000/api/pest-alerts?status=active&location=Wara
```

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "pest_name": "Wereng Coklat",
      "location": "Kecamatan Wara",
      "description": "Serangan wereng coklat pada tanaman padi",
      "severity": "high",
      "status": "active",
      "reported_by": 1,
      "reporter_name": "Budi Santoso",
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T10:30:00.000Z"
    }
  ],
  "count": 1
}
```

---

### 2. Get Pest Alert by ID

**Endpoint:** `GET /api/pest-alerts/:id`

**Example Request:**
```bash
curl http://localhost:3000/api/pest-alerts/1
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "pest_name": "Wereng Coklat",
    "location": "Kecamatan Wara",
    "description": "Serangan wereng coklat pada tanaman padi",
    "severity": "high",
    "status": "active",
    "reported_by": 1,
    "reporter_name": "Budi Santoso",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 3. Create Pest Alert

**Endpoint:** `POST /api/pest-alerts`

**Request Body:**
```json
{
  "pest_name": "Hama Baru",
  "location": "Palopo",
  "description": "Deskripsi hama",
  "severity": "high",
  "reported_by": 1
}
```

**Required Fields:**
- `pest_name` (string)
- `location` (string)

**Optional Fields:**
- `description` (string)
- `severity` (string) - Values: `low`, `medium`, `high` (default: `medium`)
- `reported_by` (integer) - User ID

**Example Request:**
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

**Example Response:**
```json
{
  "success": true,
  "message": "Pest alert created successfully",
  "data": {
    "id": 5,
    "pest_name": "Hama Baru",
    "location": "Palopo",
    "description": "Deskripsi hama",
    "severity": "high",
    "status": "active",
    "reported_by": 1,
    "created_at": "2024-01-15T11:00:00.000Z",
    "updated_at": "2024-01-15T11:00:00.000Z"
  }
}
```

---

### 4. Update Pest Alert

**Endpoint:** `PUT /api/pest-alerts/:id`

**Request Body:** (All fields optional)
```json
{
  "pest_name": "Updated Name",
  "location": "Updated Location",
  "description": "Updated description",
  "severity": "medium",
  "status": "resolved"
}
```

**Example Request:**
```bash
curl -X PUT http://localhost:3000/api/pest-alerts/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "resolved"}'
```

---

### 5. Delete Pest Alert

**Endpoint:** `DELETE /api/pest-alerts/:id`

**Example Request:**
```bash
curl -X DELETE http://localhost:3000/api/pest-alerts/1
```

**Example Response:**
```json
{
  "success": true,
  "message": "Pest alert deleted successfully",
  "data": { ... }
}
```

---

### 6. Get Pest Alerts Statistics

**Endpoint:** `GET /api/pest-alerts/stats/summary`

**Example Request:**
```bash
curl http://localhost:3000/api/pest-alerts/stats/summary
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "total_alerts": "10",
    "active_alerts": "7",
    "resolved_alerts": "3",
    "high_severity": "4",
    "medium_severity": "5",
    "low_severity": "1"
  }
}
```

---

## 🌤️ Weather API

### 1. Get All Weather Data

**Endpoint:** `GET /api/weather`

**Query Parameters:**
- `location` (optional) - Filter by location
- `limit` (optional) - Limit results (default: 10)

**Example Request:**
```bash
curl http://localhost:3000/api/weather?location=Palopo&limit=5
```

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "location": "Palopo",
      "temperature": 28.5,
      "humidity": 75,
      "weather_condition": "Partly Cloudy",
      "wind_speed": 12.5,
      "rainfall": 0,
      "recorded_at": "2024-01-15T10:00:00.000Z"
    }
  ],
  "count": 1
}
```

---

### 2. Get Latest Weather by Location

**Endpoint:** `GET /api/weather/latest/:location`

**Example Request:**
```bash
curl http://localhost:3000/api/weather/latest/Palopo
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "location": "Palopo",
    "temperature": 28.5,
    "humidity": 75,
    "weather_condition": "Partly Cloudy",
    "wind_speed": 12.5,
    "rainfall": 0,
    "recorded_at": "2024-01-15T10:00:00.000Z"
  }
}
```

---

### 3. Save Weather Data

**Endpoint:** `POST /api/weather`

**Request Body:**
```json
{
  "location": "Palopo",
  "temperature": 29.5,
  "humidity": 75,
  "weather_condition": "Sunny",
  "wind_speed": 12.0,
  "rainfall": 0
}
```

**Required Fields:**
- `location` (string)

**Optional Fields:**
- `temperature` (decimal)
- `humidity` (integer)
- `weather_condition` (string)
- `wind_speed` (decimal)
- `rainfall` (decimal)

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/weather \
  -H "Content-Type: application/json" \
  -d '{
    "location": "Palopo",
    "temperature": 29.5,
    "humidity": 75,
    "weather_condition": "Sunny",
    "wind_speed": 12.0,
    "rainfall": 0
  }'
```

---

### 4. Get Weather Statistics

**Endpoint:** `GET /api/weather/stats/:location`

**Query Parameters:**
- `days` (optional) - Number of days to analyze (default: 7)

**Example Request:**
```bash
curl http://localhost:3000/api/weather/stats/Palopo?days=7
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "location": "Palopo",
    "avg_temperature": "28.75",
    "max_temperature": "31.20",
    "min_temperature": "26.50",
    "avg_humidity": "73.50",
    "total_rainfall": "15.50",
    "data_points": "7"
  }
}
```

---

## 🌱 Fertilizer API

### 1. Get All Calculations

**Endpoint:** `GET /api/fertilizer`

**Query Parameters:**
- `user_id` (optional) - Filter by user ID
- `crop_type` (optional) - Filter by crop type
- `limit` (optional) - Limit results (default: 20)

**Example Request:**
```bash
curl http://localhost:3000/api/fertilizer?crop_type=Padi&limit=10
```

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "user_name": "Budi Santoso",
      "location": "Palopo",
      "land_area": 1000,
      "crop_type": "Padi",
      "nitrogen_amount": 120,
      "phosphorus_amount": 60,
      "potassium_amount": 40,
      "total_cost": 1500000,
      "notes": "Perhitungan untuk musim tanam pertama",
      "created_at": "2024-01-15T09:00:00.000Z"
    }
  ],
  "count": 1
}
```

---

### 2. Get Calculation by ID

**Endpoint:** `GET /api/fertilizer/:id`

**Example Request:**
```bash
curl http://localhost:3000/api/fertilizer/1
```

---

### 3. Create Calculation

**Endpoint:** `POST /api/fertilizer`

**Request Body:**
```json
{
  "user_id": 1,
  "land_area": 1000,
  "crop_type": "Padi",
  "nitrogen_amount": 120,
  "phosphorus_amount": 60,
  "potassium_amount": 40,
  "total_cost": 1500000,
  "notes": "Perhitungan untuk musim tanam"
}
```

**Required Fields:**
- `land_area` (decimal)
- `crop_type` (string)

**Optional Fields:**
- `user_id` (integer)
- `nitrogen_amount` (decimal)
- `phosphorus_amount` (decimal)
- `potassium_amount` (decimal)
- `total_cost` (decimal)
- `notes` (string)

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/fertilizer \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 1,
    "land_area": 1000,
    "crop_type": "Padi",
    "nitrogen_amount": 120,
    "phosphorus_amount": 60,
    "potassium_amount": 40,
    "total_cost": 1500000,
    "notes": "Perhitungan untuk musim tanam"
  }'
```

---

### 4. Update Calculation

**Endpoint:** `PUT /api/fertilizer/:id`

**Request Body:** (All fields optional)
```json
{
  "total_cost": 1600000,
  "notes": "Update biaya pupuk"
}
```

---

### 5. Delete Calculation

**Endpoint:** `DELETE /api/fertilizer/:id`

**Example Request:**
```bash
curl -X DELETE http://localhost:3000/api/fertilizer/1
```

---

### 6. Get Statistics

**Endpoint:** `GET /api/fertilizer/stats/summary`

**Example Request:**
```bash
curl http://localhost:3000/api/fertilizer/stats/summary
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "summary": {
      "total_calculations": "10",
      "total_land_area": "8500.00",
      "total_cost": "12750000.00",
      "avg_land_area": "850.00",
      "crop_types_count": "3",
      "users_count": "5"
    },
    "by_crop": [
      {
        "crop_type": "Padi",
        "count": "6",
        "total_area": "5000.00",
        "avg_cost": "1500000.00"
      },
      {
        "crop_type": "Jagung",
        "count": "3",
        "total_area": "2500.00",
        "avg_cost": "900000.00"
      }
    ]
  }
}
```

---

## 👥 Users API

### 1. Get All Users

**Endpoint:** `GET /api/users`

**Query Parameters:**
- `location` (optional) - Filter by location

**Example Request:**
```bash
curl http://localhost:3000/api/users?location=Palopo
```

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Budi Santoso",
      "email": "budi@example.com",
      "phone": "081234567890",
      "location": "Palopo",
      "created_at": "2024-01-10T08:00:00.000Z",
      "updated_at": "2024-01-10T08:00:00.000Z"
    }
  ],
  "count": 1
}
```

---

### 2. Get User by ID

**Endpoint:** `GET /api/users/:id`

**Example Request:**
```bash
curl http://localhost:3000/api/users/1
```

---

### 3. Create User

**Endpoint:** `POST /api/users`

**Request Body:**
```json
{
  "name": "User Baru",
  "email": "userbaru@example.com",
  "phone": "081234567890",
  "location": "Palopo"
}
```

**Required Fields:**
- `name` (string)
- `email` (string) - Must be unique

**Optional Fields:**
- `phone` (string)
- `location` (string)

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "User Baru",
    "email": "userbaru@example.com",
    "phone": "081234567890",
    "location": "Palopo"
  }'
```

**Error Response (Duplicate Email):**
```json
{
  "success": false,
  "message": "Email already exists"
}
```

---

### 4. Update User

**Endpoint:** `PUT /api/users/:id`

**Request Body:** (All fields optional)
```json
{
  "name": "Updated Name",
  "phone": "081234567899",
  "location": "Makassar"
}
```

---

### 5. Delete User

**Endpoint:** `DELETE /api/users/:id`

**Example Request:**
```bash
curl -X DELETE http://localhost:3000/api/users/1
```

---

## 🔍 Additional Endpoints

### Health Check

**Endpoint:** `GET /health`

**Example Request:**
```bash
curl http://localhost:3000/health
```

**Example Response:**
```json
{
  "status": "healthy",
  "database": "connected",
  "timestamp": "2024-01-15T12:00:00.000Z"
}
```

---

### Root Endpoint

**Endpoint:** `GET /`

**Example Request:**
```bash
curl http://localhost:3000
```

**Example Response:**
```json
{
  "message": "TaniPintar API Server",
  "version": "1.0.0",
  "endpoints": {
    "pestAlerts": "/api/pest-alerts",
    "weather": "/api/weather",
    "fertilizer": "/api/fertilizer",
    "users": "/api/users"
  }
}
```

---

## 📝 Notes

1. Semua timestamps menggunakan format ISO 8601
2. Decimal values menggunakan format dengan 2 digit desimal
3. String search menggunakan case-insensitive matching
4. Pagination belum diimplementasikan (gunakan `limit` parameter)
5. Authentication belum diimplementasikan

---

## 🚀 Rate Limiting

Saat ini tidak ada rate limiting. Untuk production, disarankan menambahkan rate limiting middleware.

---

## 📞 Support

Untuk pertanyaan atau issue, silakan hubungi tim development.

---

**Last Updated:** 2024-01-15
**API Version:** 1.0.0
