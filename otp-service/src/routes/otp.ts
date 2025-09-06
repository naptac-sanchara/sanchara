import { Router } from "express";
import { sendOtpController } from "../controllers/otpController";

const router = Router();

router.post("/send-otp", sendOtpController);

export default router;
