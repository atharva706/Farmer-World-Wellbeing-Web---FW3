import express from 'express';
import authh from '../controllers/authController.js';

const router = express.Router();

router.post("/signup", authh.signUp);
//router.post("/login", login);

export default router;