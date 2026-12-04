const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5000', 10),
  clientUrl:
    process.env.CLIENT_URL ||
    'https://salmank.in,https://www.salmank.in,https://my-portfolio-frontend-vzr9.vercel.app,http://localhost:5173,http://127.0.0.1:5173',
  mongoUri: process.env.MONGODB_URI || (isServerless ? '' : 'mongodb://127.0.0.1:27017/salman_portfolio'),
  jwtSecret: process.env.JWT_SECRET || 'dev_only_fallback_secret_change_in_production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  isServerless,
};

if (env.nodeEnv === 'production' && (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 24)) {
  console.warn(
    'WARNING: JWT_SECRET is missing or shorter than 24 characters in production. Please set a strong JWT_SECRET environment variable.'
  );
}

module.exports = env;
