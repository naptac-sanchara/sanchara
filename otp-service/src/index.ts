import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";
import { VercelRequest, VercelResponse } from "@vercel/node";

dotenv.config();
const app = express();

app.use(express.json());
app.use("/api/v1", authRoutes);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`OTP service listening on port ${port}`));
}

// Export handler
export default (req: VercelRequest, res: VercelResponse) => {
  app(req, res);
};
