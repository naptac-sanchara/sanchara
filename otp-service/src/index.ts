import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";

dotenv.config();
const app = express();

app.use(express.json());
app.use("/api/v1", authRoutes);

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Sanchara OTP service",
    endpoints: { sendOtp: "/api/v1/send-otp" },
  });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`OTP service listening on port ${port}`));
}

export default app;
