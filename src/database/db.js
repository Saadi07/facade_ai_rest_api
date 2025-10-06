import mongoose from 'mongoose';
import { MONGODB_URI } from '../config/vars.js';
import { info, error as _error } from '../config/logger.js';
// import seedUserData from './seeds/userSeed.js'

const options = {
  serverSelectionTimeoutMS: 10000
};

const connectToMongoDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI, options);
    info('Connected to MongoDB');
    // Seed user data during startup
    // await seedUserData();
  } catch (error) {
    _error(error.stack);
    process.exit(1)
  }
};


connectToMongoDB();

export default mongoose.connection;
