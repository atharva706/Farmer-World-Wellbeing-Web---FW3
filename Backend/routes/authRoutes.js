import express from 'express';
import authh from '../controllers/authController.js';
import { verifyAdmin } from '../middleware/verifyAdmin.js';

const router = express.Router();

router.post("/signup", authh.signUp);
router.post("/login", authh.login);
router.post("/signupAdmin" , authh.signupAdmin)
router.post("/loginAdmin" , authh.loginAdmin)
router.post("/logoutAdmin" , authh.adminLogout)
router.get("/admin/me", verifyAdmin, authh.getAdminMe);

export default router;