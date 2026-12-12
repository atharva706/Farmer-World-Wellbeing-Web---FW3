// server.js (ES Modules)
import 'dotenv/config'; // ✅ Must be first — loads .env before any other imports
import express from 'express';
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from './config/db.js';


connectDB();

// Import Route Files (✅ ES Modules)
//import committeeRoutes from './routes/committeeRoutes.js';
//import serviceRoutes from './routes/serviceRoutes.js';
import authRoute from './routes/authRoutes.js'
import serviceRoute from './routes/serviceRoutes.js'

const app = express();
const PORT = process.env.PORT || 3002;

// ==============================
// MIDDLEWARE
// ==============================
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(cookieParser())
app.use(express.json());

// ==============================
// ROUTE MOUNTING
// ==============================
//app.use('/api', committeeRoutes);
//app.use('/api', serviceRoutes);
app.use('/api/auth' , authRoute)
app.use('/api/services' , serviceRoute)

// Health Check / Default Route
app.get('/', (req, res) => {
    res.send("✅ FW3 Backend API is running!");
});

// ==============================
// SERVER START
// ==============================
// app.listen(PORT, () => {
//     console.log(`✅ Server running on http://localhost:${PORT}`);
// });

export default app;
