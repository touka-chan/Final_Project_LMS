// backend/utils/sms.js
// ── TextBee SMS Gateway Integration ──────────────────────────────────────────
import axios from "axios";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const TEXTBEE_BASE_URL = "https://api.textbee.dev/api/v1";
const API_KEY = process.env.TEXTBEE_API_KEY;
const DEVICE_ID = process.env.TEXTBEE_DEVICE_ID;

/**
 * Send an SMS message via TextBee gateway
 * @param {string} phoneNumber  – Recipient in international format (e.g. "+639123456789")
 * @param {string} message      – The SMS body text
 * @returns {object}            – TextBee API response data
 */
export async function sendSMS(phoneNumber, message) {
    if (!API_KEY || API_KEY === "your_api_key_here") {
        console.warn("⚠️  TextBee API key not configured. SMS not sent.");
        return null;
    }
    if (!DEVICE_ID || DEVICE_ID === "your_device_id_here") {
        console.warn("⚠️  TextBee Device ID not configured. SMS not sent.");
        return null;
    }

    try {
        const response = await axios.post(
            `${TEXTBEE_BASE_URL}/gateway/devices/${DEVICE_ID}/send-sms`,
            {
                recipients: [phoneNumber],
                message: message,
            },
            {
                headers: {
                    "x-api-key": API_KEY,
                    "Content-Type": "application/json",
                },
            }
        );
        console.log(`✅ SMS sent to ${phoneNumber}`);
        return response.data;
    } catch (err) {
        console.error("❌ SMS failed:", err.response?.data || err.message);
        throw err;
    }
}

/**
 * Format a Philippine mobile number to international format
 * Converts "09123456789" → "+639123456789"
 * @param {string} number – Raw Philippine mobile number
 * @returns {string}      – International format number
 */
export function formatPHNumber(number) {
    if (!number) return "";
    const cleaned = number.replace(/[\s\-()]/g, "");
    if (cleaned.startsWith("09") && cleaned.length === 11) {
        return "+63" + cleaned.slice(1);
    }
    if (cleaned.startsWith("+63")) return cleaned;
    if (cleaned.startsWith("63")) return "+" + cleaned;
    return cleaned;
}

// ── Pre-built message templates for EzLoan ───────────────────────────────────

export const SMS_TEMPLATES = {

    /** After successful registration */
    welcome: () =>
        `Welcome to EzLoan! Your account has been successfully registered. Please verify your account to get started and apply for a loan. Thank you for choosing EzLoan!`,

    /** After verification approved */
    verificationApproved: () =>
        `Welcome to EzLoan! Your account has been successfully verified. You may now log in and start your loan application. Thank you for choosing EzLoan!`,

    /** After verification rejected */
    verificationRejected: () =>
        `Hi! Unfortunately, your EzLoan account verification was unsuccessful. Please try again or reach out to our support team so we can help you get started.`,

    /** Payment reminder (days before due) */
    paymentReminder: (firstName, amount, dueDate, daysLeft) =>
        `Reminder: Hi ${firstName}, your loan payment of ${amount} is due on ${dueDate} (${daysLeft} day${daysLeft > 1 ? "s" : ""} left). Please pay on time to avoid penalties. - EzLoan`,

    /** Payment received confirmation */
    paymentReceived: (firstName, amount, remaining) =>
        `Hi ${firstName}, we received your payment of ${amount}. Remaining balance: ${remaining}. Thank you! - EzLoan`,

    /** Loan approved */
    loanApproved: (firstName, loanType, amount) =>
        `Great news, ${firstName}! Your ${loanType} application for ${amount} has been approved. Check your EzLoan dashboard for details. - EzLoan`,

    /** Overdue warning */
    overdueWarning: (firstName, amount, daysPast) =>
        `URGENT: Hi ${firstName}, your loan payment of ${amount} is ${daysPast} day${daysPast > 1 ? "s" : ""} overdue. Please settle immediately to avoid additional penalties. - EzLoan`,
};
