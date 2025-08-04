import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';

import tourRoute from './routes/tours.js';
import userRoute from './routes/users.js';
import authRoute from './routes/auth.js';
import preference from './routes/preference.js';
import reviewRoute from './routes/reviews.js';
import bookingRoute from './routes/booking.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static files from "uploads" folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const corsOptions = {
  origin: true,
  credentials: true,
};

// Database connection
const connect = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/tour-management');
    console.log('Db connected');
  } catch (err) {
    console.log('Db error -> ' + err);
  }
};

// Other middlewares
app.use(express.json());
app.use(cors(corsOptions));
app.use(cookieParser());



app.use('/api/v1/auth', authRoute);
app.use('/api/v1/tours', tourRoute);
app.use('/api/v1/users', userRoute);
app.use('/api/v1/review', reviewRoute);
app.use('/api/v1/booking', bookingRoute);
app.use('/api/v1/preference', preference);

app.listen(port, () => {
  connect();
  console.log('server listening on port', port);
});
