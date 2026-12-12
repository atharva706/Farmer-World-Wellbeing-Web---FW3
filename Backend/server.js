import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoute from './routes/authRoutes.js';
import serviceRoute from './routes/serviceRoutes.js';

const app = express();
const PORT = process.env.PORT || 3002;

app.set('trust proxy', 1);

const allowedOrigins = (
  process.env.CORS_ORIGINS ||
  process.env.CLIENT_URL ||
  'https://farmer-world-wellbeing-web-fw-3-w5l.vercel.app'
)
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());

// Ensure MongoDB is connected on serverless cold starts before handling API routes
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    return res.status(503).json({
      success: false,
      message: 'Database connection unavailable',
    });
  }
});

app.use('/api/auth', authRoute);
app.use('/api/services', serviceRoute);

app.get('/', (req, res) => {
  res.json({ success: true, message: 'FW3 Backend API is running!' });
});

app.get('/api/health', async (req, res) => {
  try {
    await connectDB();
    return res.status(200).json({ success: true, status: 'ok' });
  } catch (error) {
    return res.status(503).json({ success: false, status: 'db_error', message: error.message });
  }
});

if (!process.env.VERCEL) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to start local server:', err.message);
      process.exit(1);
    });
}

export default app;
