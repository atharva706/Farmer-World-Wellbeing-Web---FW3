import { EmergencyRequest } from "../models/EmergencyRequest.js"
import { GovScheme } from "../models/GovScheme.js"
import { sendEmailAlert } from '../utils/email.js'
import { sendRealSmsAlert } from '../utils/sms.js'

const triggerEmergencyProtocol = async (req, res) => {
    try {
        const { farmerName, contact, village, disasterCategory, disasterType, severity, description, requestedAmount, upiOrBankInfo } = req.body

        if (!farmerName || !contact || !village || !disasterCategory || !disasterType || !severity || !description || !upiOrBankInfo || !requestedAmount) {
            return res.status(400).json({ success: false, message: "All fields are required to fill" })
        }

        const amount = Number(requestedAmount);
        if (!Number.isFinite(amount) || amount <= 0) {
            return res.status(400).json({ success: false, message: "Enter a valid relief amount" });
        }

        const emergencyRequest = await EmergencyRequest.create({
            userId: req.user._id,
            farmerName: farmerName.trim(),
            contact: contact.trim(),
            village: village.trim(),
            disasterCategory: disasterCategory.trim(),
            disasterType: disasterType.trim(),
            severity: severity || "Medium",
            description: description.trim(),
            requestedAmount: amount,
            upiOrBankInfo: upiOrBankInfo.trim()
        })

        const officerHtml = `
      <h2>URGENT: Farmer Emergency Protocol Activated</h2>
      <p><strong>Reference ID:</strong> ${emergencyRequest._id}</p>
      <p><strong>Farmer Name:</strong> ${emergencyRequest.farmerName}</p>
      <p><strong>Farmer Email:</strong> ${req.user.email}</p>
      <p><strong>Contact No:</strong> ${emergencyRequest.contact}</p>
      <p><strong>Village:</strong> ${emergencyRequest.village}</p>
      <p><strong>Disaster:</strong> ${emergencyRequest.disasterCategory} — ${emergencyRequest.disasterType}</p>
      <p><strong>Severity:</strong> ${emergencyRequest.severity}</p>
      <p><strong>Primary Relief Requested:</strong> ₹${emergencyRequest.requestedAmount}</p>
      <p><strong>UPI / Bank Info:</strong> ${emergencyRequest.upiOrBankInfo}</p>
      <p><strong>Damage Details:</strong> ${emergencyRequest.description}</p>
    `;

        const farmerHtml = `
      <h2>Emergency Protocol Activated</h2>
      <p>Dear ${emergencyRequest.farmerName},</p>
      <p>Your emergency relief request has been logged and dispatched to local relief authorities.</p>
      <p><strong>Reference ID:</strong> ${emergencyRequest._id}</p>
      <p><strong>Village:</strong> ${emergencyRequest.village}</p>
      <p><strong>Disaster:</strong> ${emergencyRequest.disasterCategory} — ${emergencyRequest.disasterType} (${emergencyRequest.severity})</p>
      <p><strong>Primary Relief Requested:</strong> ₹${emergencyRequest.requestedAmount}</p>
      <p><strong>Status:</strong> ${emergencyRequest.status}</p>
      <p>Authorities will review your request and contact you shortly.</p>
    `;

        const smsText = `FW3 Emergency Alert Logged! Ref: ${emergencyRequest._id}. ${emergencyRequest.disasterCategory} (${emergencyRequest.disasterType}) in ${emergencyRequest.village}. Relief Req: Rs.${emergencyRequest.requestedAmount}.`;

        const officeEmail = process.env.OFFICER_EMAIL || process.env.OFFICER_DEFAULT_EMAIL

        const [officerEmailResult, farmerEmailResult, farmerSmsResult] = await Promise.all([
            sendEmailAlert({ role: "officer", email: officeEmail }, `EMERGENCY: ${disasterType} in ${village}`, officerHtml),
            sendEmailAlert({ role: "farmer", email: req.user.email }, `EMERGENCY: Emergency protocol activated`, farmerHtml),
            sendRealSmsAlert({ role: "Farmer", phone: contact }, smsText),

        ])

        return res.status(201).json({
            success: true, message: "Emergency protocol triggered", emergencyRequest, notifications: {
                officerEmail: officerEmailResult.status,
                farmerEmail: farmerEmailResult.status,
                farmerSms: farmerSmsResult.status,
            },
        })
    } catch (error) {
        return res.status(500).json({ success: false, message: error?.message })
    }
}

const getMyEmergencyRequests = async (req, res) => {
    try {
        const requests  = await EmergencyRequest.find({ userId: req.user._id }).sort({ createdAt: -1 })

        return res.status(200).json({ success: true, requests  })
    } catch (error) {
        return res.status(500).json({ success: false, message: error?.message })
    }
}

const getGovSchemes = async (req, res) => {
    try {
        const { category, search } = req.query;
        const filter = {};

        if (category && category !== "All") {
            filter.category = category;
        }

        if (search && search.trim()) {
            const regex = { $regex: search.trim(), $options: "i" };
            filter.$or = [{ title: regex }, { description: regex }];
        }

        const schemes = await GovScheme.find(filter).sort({
            launchedOrUpdatedAt: -1,
            createdAt: -1,
        });

        return res.status(200).json({ success: true, schemes });
    } catch (error) {
        return res.status(500).json({ success: false, message: error?.message });
    }
};

export default { triggerEmergencyProtocol, getMyEmergencyRequests, getGovSchemes }