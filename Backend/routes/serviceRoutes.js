import express from 'express';
import test from '../controllers/soilTestController.js'
import { verifyUser } from '../middleware/verifyUser.js';


const router = express.Router();

router.post('/soilTestAppointment' , verifyUser,test.SoilTesting );
router.get('/my-soil-test' , verifyUser , test.getMySoilTests)

export default router