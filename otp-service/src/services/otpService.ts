import { prisma } from "../db/prisma";
import { twilioClient } from "../config/twilio";
import { generateOtp } from "../utils/generateOtp";

const TWILIO_PHONE = process.env.TWILIO_PHONE_NUMBER!;

const MAX_ATTEMPTS = 5;
const failedAttempts = new Map<string, number>();

export async function sendOtp(phone: string) {
  if (typeof phone !== "string" || !phone) {
    throw new Error("Phone number is required");
  }
  failedAttempts.delete(phone);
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
  if (typeof phone !== "string" || typeof otp !== "string" || !phone || !otp) {
    throw new Error("Phone and OTP are required");
  }
  if ((failedAttempts.get(phone) || 0) >= MAX_ATTEMPTS) {
    throw new Error("Too many attempts, request a new OTP");
  }

  // Only the most recent unverified code for this phone is valid
  const record = await prisma.oTP.findFirst({
    where: { phone, verified: false },
    orderBy: { createdAt: "desc" },
  });

  if (!record || record.otp !== otp) {
    failedAttempts.set(phone, (failedAttempts.get(phone) || 0) + 1);
    throw new Error("Invalid OTP");
  }

  if (record.expiresAt < new Date()) {
    throw new Error("OTP expired");
  }

  failedAttempts.delete(phone);

  await prisma.oTP.update({
    where: { id: record.id },
    data: { verified: true },
  });

  return { success: true, message: "OTP verified" };
}
