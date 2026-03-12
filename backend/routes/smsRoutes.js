// backend/routes/smsRoutes.js
// ── SMS routes for testing and sending notifications ─────────────────────────
import express from "express";
import { sendSMS, formatPHNumber, SMS_TEMPLATES } from "../utils/sms.js";

const router = express.Router();

// ── TEST: Send a test SMS ────────────────────────────────────────────────────
// POST /api/sms/test
// Body: { "phoneNumber": "09123456789", "message": "Hello!" }
router.post("/test", async (req, res) => {
    try {
        const { phoneNumber, message } = req.body;

        if (!phoneNumber) {
            return res.status(400).json({ message: "Phone number is required." });
        }
        if (!message) {
            return res.status(400).json({ message: "Message is required." });
        }

        const formattedNumber = formatPHNumber(phoneNumber);
        const result = await sendSMS(formattedNumber, message);

        if (!result) {
            return res.status(503).json({
                message: "SMS service not configured. Check TEXTBEE_API_KEY and TEXTBEE_DEVICE_ID in .env",
            });
        }

        res.status(200).json({
            message: "SMS sent successfully!",
            data: result,
        });
    } catch (err) {
        console.error("SMS test error:", err);
        res.status(500).json({
            message: "Failed to send SMS.",
            error: err.response?.data || err.message,
        });
    }
});

// ── Send payment reminder ────────────────────────────────────────────────────
// POST /api/sms/payment-reminder
// Body: { "phoneNumber": "09...", "firstName": "John", "amount": "₱4,850", "dueDate": "Apr 01, 2026", "daysLeft": 3 }
router.post("/payment-reminder", async (req, res) => {
    try {
        const { phoneNumber, firstName, amount, dueDate, daysLeft } = req.body;

        if (!phoneNumber || !firstName || !amount || !dueDate || !daysLeft) {
            return res.status(400).json({ message: "All fields are required." });
        }

        const formattedNumber = formatPHNumber(phoneNumber);
        const smsMessage = SMS_TEMPLATES.paymentReminder(firstName, amount, dueDate, daysLeft);
        const result = await sendSMS(formattedNumber, smsMessage);

        if (!result) {
            return res.status(503).json({ message: "SMS service not configured." });
        }

        res.status(200).json({ message: "Payment reminder sent!", data: result });
    } catch (err) {
        console.error("Payment reminder SMS error:", err);
        res.status(500).json({ message: "Failed to send reminder.", error: err.response?.data || err.message });
    }
});

// ── Send overdue warning ─────────────────────────────────────────────────────
// POST /api/sms/overdue-warning
// Body: { "phoneNumber": "09...", "firstName": "John", "amount": "₱4,850", "daysPast": 5 }
router.post("/overdue-warning", async (req, res) => {
    try {
        const { phoneNumber, firstName, amount, daysPast } = req.body;

        if (!phoneNumber || !firstName || !amount || !daysPast) {
            return res.status(400).json({ message: "All fields are required." });
        }

        const formattedNumber = formatPHNumber(phoneNumber);
        const smsMessage = SMS_TEMPLATES.overdueWarning(firstName, amount, daysPast);
        const result = await sendSMS(formattedNumber, smsMessage);

        if (!result) {
            return res.status(503).json({ message: "SMS service not configured." });
        }

        res.status(200).json({ message: "Overdue warning sent!", data: result });
    } catch (err) {
        console.error("Overdue warning SMS error:", err);
        res.status(500).json({ message: "Failed to send warning.", error: err.response?.data || err.message });
    }
});

export default router;
