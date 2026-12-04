const connectDB = require('../config/db');
const Admin = require('../models/Admin');
const { seedInitialPortfolioData } = require('./seedData');

async function runSeed() {
  try {
    await connectDB();
    await seedInitialPortfolioData();

    const adminEmail = process.env.ADMIN_SETUP_EMAIL;
    const adminPassword = process.env.ADMIN_SETUP_PASSWORD;
    const adminName = process.env.ADMIN_SETUP_NAME || 'Salman Faris';

    if (adminEmail && adminPassword) {
      const existing = await Admin.countDocuments();
      if (existing === 0) {
        await Admin.create({
          name: adminName,
          email: adminEmail,
          password: adminPassword,
          role: 'superadmin',
        });
        console.log(`Initial admin created for ${adminEmail}`);
      }
    }

    console.log('Seed completed.');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

runSeed();
