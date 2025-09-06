import express from "express";
import { sendOtp, verifyOtp } from "../services/otpService";

const router = express.Router();

// Send OTP
router.post("/send-otp", async (req, res) => {
  const { phone } = req.body;
  try {
    const result = await sendOtp("+91"+phone);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Verify OTP
router.post("/verify-otp", async (req, res) => {
  const { phone, otp } = req.body;
  try {
    const result = await verifyOtp("+91"+phone, otp);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
