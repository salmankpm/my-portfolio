const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const path = require('path');

const env = require('./config/env');
const connectDB = require('./config/db');
const { seedInitialPortfolioData } = require('./utils/seedData');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const UploadAsset = require('./models/UploadAsset');

const authRoutes = require('./routes/authRoutes');
const portfolioRoutes = require('./routes/portfolioRoutes');
const profileRoutes = require('./routes/profileRoutes');
const projectRoutes = require('./routes/projectRoutes');
const skillRoutes = require('./routes/skillRoutes');
const experienceRoutes = require('./routes/experienceRoutes');
const educationRoutes = require('./routes/educationRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const messageRoutes = require('./routes/messageRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();

// Trust Vercel / reverse proxy headers for rate limiting & secure cookies
app.set('trust proxy', 1);

const DEFAULT_ALLOWED_ORIGINS = [
  'https://salmank.in',
  'https://www.salmank.in',
  'https://my-portfolio-frontend-vzr9.vercel.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

const envOrigins = env.clientUrl
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const allowedOrigins = Array.from(new Set([...DEFAULT_ALLOWED_ORIGINS, ...envOrigins]));

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes('*')) {
      return callback(null, true);
    }
    const normalized = origin.replace(/\/+$/, '');
    if (allowedOrigins.includes(normalized)) {
      return callback(null, true);
    }
    return callback(null, false);
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  credentials: true,
  optionsSuccessStatus: 204,
};

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(cookieParser());

// Ensure MongoDB connection & initial seed on serverless cold starts
let seedPromise = null;
const ensureDbMiddleware = async (req, res, next) => {
  try {
    await connectDB();
    const cache = globalThis._mongooseCache;
    if (cache && !cache.seeded) {
      if (!seedPromise) {
        seedPromise = seedInitialPortfolioData()
          .then(() => {
            cache.seeded = true;
          })
          .catch((err) => {
            seedPromise = null;
            console.error('Seed warning:', err.message);
          });
      }
      await seedPromise;
    }
    return next();
  } catch (err) {
    return next(err);
  }
};

// Root status route
app.get('/', (req, res) => {
  res.json({
    success: true,
    name: 'Salman Faris Portfolio API',
    status: 'ok',
    endpoints: {
      health: '/api/health',
      portfolio: '/api/portfolio',
    },
  });
});

// Health check (also verifies live MongoDB connectivity)
app.get('/api/health', async (req, res) => {
  let dbConnected = mongoose.connection.readyState === 1;
  let dbError = null;
  if (!dbConnected && env.mongoUri) {
    try {
      await connectDB();
      dbConnected = mongoose.connection.readyState === 1;
    } catch (err) {
      dbError = err.message;
    }
  }

  res.json({
    success: true,
    status: 'ok',
    dbConnected,
    dbState: mongoose.connection.readyState,
    hasMongoUri: Boolean(env.mongoUri),
    ...(dbError ? { dbError } : {}),
    timestamp: new Date().toISOString(),
  });
});

// Serve MongoDB-persisted uploaded files (used on serverless deployments)
app.get('/uploads/assets/:id/:filename?', ensureDbMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(404).json({ success: false, message: 'Asset not found.' });
    }
    const asset = await UploadAsset.findById(id).lean();
    if (!asset) {
      return res.status(404).json({ success: false, message: 'Asset not found.' });
    }
    res.setHeader('Content-Type', asset.mimeType);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    const buf = Buffer.isBuffer(asset.data) ? asset.data : Buffer.from(asset.data.buffer || asset.data);
    return res.send(buf);
  } catch (err) {
    return next(err);
  }
});

// Static uploads directory (for bundled project SVGs & local disk uploads)
app.use('/uploads', express.static(path.resolve(__dirname, 'uploads')));

// API routes (ensure DB connection first)
app.use('/api', ensureDbMiddleware);
app.use('/api/auth', authRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/experiences', experienceRoutes);
app.use('/api/education', educationRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
