import twilio from "twilio";
import dotenv from "dotenv";

dotenv.config();
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID as string,
  process.env.TWILIO_AUTH_TOKEN as string
);

export const sendOTP = async (phoneNumber: string, otp: string) => {
  try {
    const message = await client.messages.create({
      body: `Your OTP is ${otp}`,
      from: process.env.TWILIO_PHONE_NUMBER, // your Twilio number
      to: phoneNumber,
    });

    return message;
  } catch (error: any) {
    console.error("Error sending SMS via Twilio:", error.message);
    throw new Error("Failed to send OTP");
  }
};
