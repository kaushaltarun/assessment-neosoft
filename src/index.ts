import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import mongoose from 'mongoose';
import app from './app';
import run from './utils/bootstrap';

const PORT = process.env.PORT || 5000;
const MONGO_URL:any= process.env.MONGODB_URL;

if (!MONGO_URL) {
  console.error('MONGO_URL not defined in .env');
  process.exit(1);
}

async function startServer() {
  try {
    
    await mongoose.connect(MONGO_URL);
    console.log('Database connected successfully');
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT} `);
    });
    run();
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1); 
  }
}

startServer();
