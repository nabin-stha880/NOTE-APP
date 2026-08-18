const mongoose = require('mongoose');

async function connectDatabase() {
  const connectionString = process.env.MONGODB_URI;

  if (!connectionString) {
    throw new Error('MONGODB_URI is not configured. Create a .env file from .env.example.');
  }

  await mongoose.connect(connectionString);
  console.log('MongoDB connected successfully');
}

async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    console.log('MongoDB disconnected.');
  }
}

module.exports = { connectDatabase, disconnectDatabase };
