require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const compression = require('compression');
const rateLimit = require('express-rate-limit');

const app = express();

// Telemetry middleware for API benchmarking
app.use((req, res, next) => {
  const start = process.hrtime();
  res.on('finish', () => {
    const diff = process.hrtime(start);
    const time = diff[0] * 1e3 + diff[1] * 1e-6;
    if (process.env.NODE_ENV !== 'production' || time > 500) {
      console.log(`[Telemetry] ${req.method} ${req.url} - ${time.toFixed(3)} ms`);
    }
  });
  next();
});

// Compression & Body Parsing
app.use(compression());
app.use(cors());
app.use(express.json());

// Rate Limiting (100 reqs / 15 mins)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  standardHeaders: true, 
  legacyHeaders: false, 
});
app.use('/api/', apiLimiter);

// Database connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smartcrm';

mongoose.connect(MONGO_URI, {
  maxPoolSize: 100,
  minPoolSize: 10,
})
  .then(() => console.log('MongoDB connected (Pool optimized)'))
  .catch(err => console.log('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/leads', require('./routes/leads'));
app.use('/api/features', require('./routes/features'));
app.use('/api/emails', require('./routes/emails'));
app.use('/api/meetings', require('./routes/meetings'));

const http = require('http');
const { Server } = require('socket.io');

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // Adjust for production
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  },
  pingInterval: 10000, // Faster heartbeats for real-time stability
  pingTimeout: 5000,
  transports: ['websocket', 'polling'] // Prioritize WebSockets to reduce initial handshake delay
});

io.on('connection', (socket) => {
  console.log('New client connected to Socket.io');
  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

app.set('io', io);

// Initialize Cron Jobs
const initCronJobs = require('./cron');
initCronJobs();

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
