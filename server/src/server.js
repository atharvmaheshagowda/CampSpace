const app = require('./app');
const config = require('./config/env');
const connectDB = require('./config/db');
const ensureDemoSeed = require('./config/autoSeed');

const PORT = config.port;

// Initialize database connection & ensure demo credentials exist
const startServer = async () => {
  await connectDB();
  await ensureDemoSeed();

  app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`  Campspace Server`);
    console.log(`  Port:    ${PORT}`);
    console.log(`  Health:  http://localhost:${PORT}/api/health`);
    console.log(`  Env:     ${config.nodeEnv}`);
    console.log(`=========================================`);
  });
};

startServer();

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('[Unhandled Rejection]', err.message);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('[Uncaught Exception]', err.message);
  process.exit(1);
});
