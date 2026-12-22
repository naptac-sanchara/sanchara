import { Request, Response } from "express";
import { sendOTP } from "../utils/twilio";

export const sendOtpController = async (req: Request, res: Response) => {
  try {
    const { phoneNumber } = req.body;
    if (!phoneNumber) {
      return res.status(400).json({ error: "Phone number is required" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Send OTP via Twilio
    const result = await sendOTP(phoneNumber, otp);

    return res.json({
      success: true,
      otp, // ⚠️ only for testing, remove in production
      sid: result.sid,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};
