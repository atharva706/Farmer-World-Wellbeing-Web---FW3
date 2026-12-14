import express from 'express';
import test from '../controllers/soilTestController.js'
import govAssistance from "../controllers/govAssistanceController.js"
import { verifyUser } from '../middleware/verifyUser.js';


const router = express.Router();

// for soil testing module
router.post('/soilTestAppointment', verifyUser, test.SoilTesting);
router.get('/my-soil-test', verifyUser, test.getMySoilTests)


// for gov assistance
router.post("/emergency-trigger",verifyUser, govAssistance.triggerEmergencyProtocol)
router.get("/my-emergency-requests",verifyUser, govAssistance.getMyEmergencyRequests)
router.get("/gov-schemes", govAssistance.getGovSchemes);


export default router