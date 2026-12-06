import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

// Cached connection object
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (!MONGODB_URI) {
    throw new Error(
      'Please define MONGODB_URI in .env.local (see .env.example)'
    );
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 5,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts);
  }

  const connectionPromise = cached.promise;
  try {
    cached.conn = await connectionPromise;
    return cached.conn;
  } catch (error) {
    if (cached.promise === connectionPromise) {
      cached.promise = null;
      cached.conn = null;
    }
    throw error;
  }
}

export default dbConnect;