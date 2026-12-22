import { Request, Response } from "express";
import { sendOTP } from "../utils/twilio";
import { generateOtp } from "../utils/generateOtp";

export const sendOtpController = async (req: Request, res: Response) => {
  try {
    const { phoneNumber } = req.body;
    if (!phoneNumber) {
      return res.status(400).json({ error: "Phone number is required" });
    }

    const otp = generateOtp();

    // Send OTP via Twilio
    const result = await sendOTP(phoneNumber, otp);

    return res.json({
      success: true,
      sid: result.sid,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};
