import { SoilTest } from "../models/SoilTest.js"
import {sendEmailAlert} from '../utils/email.js'
import {sendRealSmsAlert} from '../utils/sms.js';

const SoilTesting = async (req, res) => {
    try {
        const { farmerName, farmerEmail, contactNo, scheduledAt, timeSlot, farmLocation, pincode } = req.body;

        if (!farmerName || !farmerEmail || !contactNo || !scheduledAt || !timeSlot || !farmLocation || !pincode) {
            return res.status(400).json({ success: false, message: "All fields are required to fill" })
        }

        const parsedDate = new Date(scheduledAt);
        if (Number.isNaN(parsedDate.getTime())) {
            return res
                .status(400)
                .json({ success: false, message: "Invalid appointment date" });
        }

        const appointment = await SoilTest.create({
            userId: req.user._id,
            farmerName: farmerName.trim(),
            farmerEmail: farmerEmail.trim().toLowerCase(),
            contactNo: contactNo.trim(),
            scheduledAt: parsedDate,
            timeSlot: timeSlot.trim(),
            farmLocation: farmLocation.trim(),
            pincode: String(pincode).trim(),
        })

        const formattedDate = parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });

        const officerEmail =
            process.env.OFFICER_EMAIL || process.env.OFFICER_DEFAULT_EMAIL;

        const officerHtml = `
      <h2>New Soil Testing Appointment Request</h2>
      <p><strong>Reference ID:</strong> ${appointment._id}</p>
      <p><strong>Farmer Name:</strong> ${farmerName}</p>
      <p><strong>Farmer Email:</strong> ${farmerEmail}</p>
      <p><strong>Contact No:</strong> ${contactNo}</p>
      <p><strong>Date & Time Slot:</strong> ${formattedDate} (${timeSlot})</p>
      <p><strong>Farm Location:</strong> ${farmLocation} - ${pincode}</p>
    `;

        const farmerHtml = `
      <h2>Soil Testing Appointment Confirmed</h2>
      <p>Dear ${farmerName},</p>
      <p>Your soil testing appointment has been booked.</p>
      <p><strong>Reference ID:</strong> ${appointment._id}</p>
      <p><strong>Date & Time Slot:</strong> ${formattedDate} (${timeSlot})</p>
      <p><strong>Farm Location:</strong> ${farmLocation} - ${pincode}</p>
      <p>An agricultural officer has been notified and will review your request.</p>
    `;

        const smsText = `FW3 Soil Testing Confirmed! Ref: ${appointment._id}. Date: ${formattedDate}, Time: ${timeSlot}. Location: ${farmLocation} (${pincode}).`;

        const [officerEmailResult, farmerEmailResult, farmerSmsResult] =
            await Promise.all([
                sendEmailAlert(
                    { role: "Officer", email: officerEmail },
                    `New Soil Test Booking - ${farmerName}`,
                    officerHtml
                ),
                sendEmailAlert(
                    { role: "Farmer", email: farmerEmail },
                    "Soil Testing Appointment Confirmation",
                    farmerHtml
                ),
                sendRealSmsAlert({ role: "Farmer", phone: contactNo }, smsText),
            ]);


        return res.status(201).json({
            success: true,
            message: "Soil test booking details saved successfully!",
            appointment,
            notifications: {
                officerEmail: officerEmailResult.status,
                farmerEmail: farmerEmailResult.status,
                farmerSms: farmerSmsResult.status,
            },
        });
    } catch (error) {
        console.log("error is ", error)
        return res.status(500).json({ success: false, message: "Something went wrong" })
    }
}

const getMySoilTests = async (req, res) => {
    try {
        const result = await SoilTest.find({ userId: req.user._id }).sort({ createdAt: -1 });

        return res.status(200).json({ success: true, result, message: "Appointment fetched successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export default { SoilTesting  , getMySoilTests}