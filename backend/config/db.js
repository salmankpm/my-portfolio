const dns = require('dns');
const mongoose = require('mongoose');
const env = require('./env');
const ApiError = require('../utils/ApiError');

let cached = globalThis._mongooseCache;
if (!cached) {
  cached = globalThis._mongooseCache = { conn: null, promise: null, seeded: false };
}

const isSrvDnsError = (err) =>
  err &&
  (err.syscall === 'querySrv' ||
    err.syscall === 'queryTxt' ||
    err.code === 'ECONNREFUSED' ||
    err.code === 'ETIMEOUT');

const connectWithFallback = async () => {
  const options = {
    autoIndex: true,
    serverSelectionTimeoutMS: 10000,
    family: 4,
  };

  try {
    return await mongoose.connect(env.mongoUri, options);
  } catch (err) {
    // On Windows/local ISPs, Node c-ares SRV lookups can fail with querySrv ECONNREFUSED.
    // Retry once using public DNS servers for SRV/TXT resolution.
    if (env.mongoUri.startsWith('mongodb+srv://') && isSrvDnsError(err)) {
      console.warn('Default DNS SRV lookup failed; retrying Atlas connection via 8.8.8.8 / 1.1.1.1...');
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      return await mongoose.connect(env.mongoUri, options);
    }
    throw err;
  }
};

const connectDB = async () => {
  if (!env.mongoUri) {
    throw new ApiError(
      503,
      'Database is not configured. Please set MONGODB_URI in your environment variables.'
    );
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    mongoose.set('strictQuery', true);
    cached.promise = connectWithFallback()
      .then((m) => {
        console.log(`MongoDB connected: ${m.connection.host}/${m.connection.name}`);
        return m;
      })
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};

module.exports = connectDB;
