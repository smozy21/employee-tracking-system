/*
 * Primary entry point for the employee time tracking backend.
 *
 * This file sets up an Express server, applies common middleware and
 * mounts the various route handlers used by the application. At this
 * stage the routes contain only placeholder logic and should be
 * fleshed out during later development phases. Environment
 * configuration values are loaded from a .env file at runtime.
 */

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const WebSocket = require('ws');

// Load environment variables from .env file if present
dotenv.config();

const app = express();
const server = http.createServer(app);

// Set up a WebSocket server for future real‑time updates
const wss = new WebSocket.Server({ server });

// Basic in‑memory list of connected clients. In a full
// implementation this could be replaced with more robust
// subscription management.
wss.on('connection', (ws) => {
  console.log('WebSocket client connected');
  ws.on('close', () => {
    console.log('WebSocket client disconnected');
  });
});

// Global middleware
app.use(cors());
app.use(express.json());

// Import route handlers
const authRoutes = require('./routes/auth');
const employeeRoutes = require('./routes/employees');
const geofenceRoutes = require('./routes/geofences');
const shiftRoutes = require('./routes/shifts');
const clockRoutes = require('./routes/clock');
const reportRoutes = require('./routes/reports');

// Mount routes with common prefix
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/geofences', geofenceRoutes);
app.use('/api/shifts', shiftRoutes);
app.use('/api/clock', clockRoutes);
app.use('/api/reports', reportRoutes);

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start the HTTP server
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`Backend server is running on port ${PORT}`);
});