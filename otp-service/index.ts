import express from "express";
import dotenv from "dotenv";
import authRoutes from "./src/routes/auth";

dotenv.config();
const app = express();

app.use(express.json());
app.use("/api/v1", authRoutes);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});



app.listen(process.env.PORT || 3000, () => {
  console.log(`🚀 Server running on port ${process.env.PORT || 3000}`);
});
