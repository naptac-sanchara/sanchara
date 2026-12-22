import { prisma } from "../db/prisma";
import { twilioClient } from "../config/twilio";
import { generateOtp } from "../utils/generateOtp";

const TWILIO_PHONE = process.env.TWILIO_PHONE_NUMBER!;

export async function sendOtp(phone: string) {
  const otp = generateOtp();

  // Expire in 5 minutes
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  // Save in DB
  await prisma.oTP.create({
    data: { phone, otp, expiresAt }
  });

  // Send via Twilio
  await twilioClient.messages.create({
    body: `Your OTP is ${otp}`,
    from: TWILIO_PHONE,
    to: phone,
  });

  return { success: true, message: "OTP sent" };
}

export async function verifyOtp(phone: string, otp: string) {
  const record = await prisma.oTP.findFirst({
    where: { phone, otp, verified: false },
    orderBy: { createdAt: "desc" },
  });

  if (!record) {
    throw new Error("Invalid OTP");
  }

  if (record.expiresAt < new Date()) {
    throw new Error("OTP expired");
  }

  await prisma.oTP.update({
    where: { id: record.id },
    data: { verified: true },
  });

  return { success: true, message: "OTP verified" };
}
