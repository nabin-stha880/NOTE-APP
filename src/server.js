require('dotenv').config({ quiet: true });

const app = require('./app');
const { connectDatabase, disconnectDatabase } = require('./config/database');

const port = Number(process.env.PORT) || 5000;
let server;

async function startServer() {
  await connectDatabase();
  server = app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
}

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down gracefully.`);
  if (server) await new Promise((resolve) => server.close(resolve));
  await disconnectDatabase();
  process.exit(0);
}

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));

startServer().catch((error) => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});
