-- Schema for employee tracking application

-- Enable PostGIS extension for spatial data types
CREATE EXTENSION IF NOT EXISTS postgis;

-- Users table represents system users (administrators and employees).
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'employee')),
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  language_preference VARCHAR(5) DEFAULT 'en',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Employees table references users and stores employment metadata.
CREATE TABLE IF NOT EXISTS employees (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  manager_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Locations table stores geofence definitions. We use PostGIS
-- geography type to represent latitude/longitude points and a
-- numeric radius for the geofence.
CREATE TABLE IF NOT EXISTS geofences (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  center_point GEOGRAPHY(Point, 4326) NOT NULL,
  radius INTEGER NOT NULL CHECK (radius > 0),
  settings JSONB,
  created_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Shifts table assigns work periods to employees and links them
-- to a geofence.
CREATE TABLE IF NOT EXISTS shifts (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  geofence_id INTEGER REFERENCES geofences(id),
  status VARCHAR(50) DEFAULT 'scheduled'
);

-- Clock records table stores individual clock in/out events and
-- durations. Location fields capture the coordinates where the
-- event occurred.
CREATE TABLE IF NOT EXISTS clock_records (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  shift_id INTEGER REFERENCES shifts(id) ON DELETE SET NULL,
  clock_in_time TIMESTAMP WITH TIME ZONE,
  clock_in_location GEOGRAPHY(Point, 4326),
  clock_out_time TIMESTAMP WITH TIME ZONE,
  clock_out_location GEOGRAPHY(Point, 4326),
  duration INTERVAL
);

-- Indexes to speed up spatial queries on geofence and clock
-- locations. GiST indexes provide efficient indexing for
-- geography columns.
CREATE INDEX IF NOT EXISTS geofences_center_idx ON geofences USING GIST (center_point);
CREATE INDEX IF NOT EXISTS clock_in_location_idx ON clock_records USING GIST (clock_in_location);
CREATE INDEX IF NOT EXISTS clock_out_location_idx ON clock_records USING GIST (clock_out_location);