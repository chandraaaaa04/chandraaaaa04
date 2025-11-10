-- TaniPintar Database Schema
-- PostgreSQL Database Setup

-- Drop tables if exists (for clean setup)
DROP TABLE IF EXISTS fertilizer_calculations CASCADE;
DROP TABLE IF EXISTS weather_data CASCADE;
DROP TABLE IF EXISTS pest_alerts CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    location VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Pest Alerts table
CREATE TABLE pest_alerts (
    id SERIAL PRIMARY KEY,
    pest_name VARCHAR(100) NOT NULL,
    location VARCHAR(100) NOT NULL,
    description TEXT,
    severity VARCHAR(20) DEFAULT 'medium', -- low, medium, high
    status VARCHAR(20) DEFAULT 'active', -- active, resolved
    reported_by INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Weather Data table
CREATE TABLE weather_data (
    id SERIAL PRIMARY KEY,
    location VARCHAR(100) NOT NULL,
    temperature DECIMAL(5,2),
    humidity INTEGER,
    weather_condition VARCHAR(50),
    wind_speed DECIMAL(5,2),
    rainfall DECIMAL(5,2),
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Fertilizer Calculations table
CREATE TABLE fertilizer_calculations (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    land_area DECIMAL(10,2) NOT NULL,
    crop_type VARCHAR(50) NOT NULL,
    nitrogen_amount DECIMAL(10,2),
    phosphorus_amount DECIMAL(10,2),
    potassium_amount DECIMAL(10,2),
    total_cost DECIMAL(12,2),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO users (name, email, phone, location) VALUES
('Budi Santoso', 'budi@example.com', '081234567890', 'Palopo'),
('Siti Aminah', 'siti@example.com', '081234567891', 'Wara'),
('Ahmad Yani', 'ahmad@example.com', '081234567892', 'Makassar');

INSERT INTO pest_alerts (pest_name, location, description, severity, status, reported_by) VALUES
('Wereng Coklat', 'Kecamatan Wara', 'Serangan wereng coklat pada tanaman padi di area sawah blok A', 'high', 'active', 1),
('Ulat Grayak', 'Kecamatan Palopo', 'Ditemukan ulat grayak pada tanaman jagung', 'medium', 'active', 2),
('Tikus Sawah', 'Kecamatan Wara', 'Populasi tikus meningkat di area persawahan', 'high', 'active', 3),
('Penggerek Batang', 'Kecamatan Palopo', 'Serangan penggerek batang pada tanaman tebu', 'low', 'resolved', 1);

INSERT INTO weather_data (location, temperature, humidity, weather_condition, wind_speed, rainfall) VALUES
('Palopo', 28.5, 75, 'Partly Cloudy', 12.5, 0),
('Wara', 27.8, 80, 'Cloudy', 10.2, 5.5),
('Makassar', 30.2, 70, 'Sunny', 15.0, 0);

INSERT INTO fertilizer_calculations (user_id, land_area, crop_type, nitrogen_amount, phosphorus_amount, potassium_amount, total_cost, notes) VALUES
(1, 1000, 'Padi', 120, 60, 40, 1500000, 'Perhitungan untuk musim tanam pertama'),
(2, 500, 'Jagung', 80, 40, 30, 800000, 'Lahan jagung di blok B'),
(3, 1500, 'Padi', 180, 90, 60, 2250000, 'Sawah area utara');

-- Create indexes for better performance
CREATE INDEX idx_pest_alerts_location ON pest_alerts(location);
CREATE INDEX idx_pest_alerts_status ON pest_alerts(status);
CREATE INDEX idx_weather_data_location ON weather_data(location);
CREATE INDEX idx_weather_data_recorded_at ON weather_data(recorded_at);
CREATE INDEX idx_fertilizer_user_id ON fertilizer_calculations(user_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pest_alerts_updated_at BEFORE UPDATE ON pest_alerts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
