const app = require('./app');
const env = require('./config/env');
const connectDB = require('./config/db');
const { seedInitialPortfolioData } = require('./utils/seedData');

async function startServer() {
  try {
    await connectDB();
    await seedInitialPortfolioData();

    app.listen(env.port, () => {
      console.log(`Server running in ${env.nodeEnv} mode on http://localhost:${env.port}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

startServer();
