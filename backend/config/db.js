const mongoose = require('mongoose');
const env = require('./env');
const ApiError = require('../utils/ApiError');

let cached = globalThis._mongooseCache;
if (!cached) {
  cached = globalThis._mongooseCache = { conn: null, promise: null, seeded: false };
}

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
    cached.promise = mongoose
      .connect(env.mongoUri, {
        autoIndex: true,
        serverSelectionTimeoutMS: 8000,
      })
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
