import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
// import OpenAI from "openai";


// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });


import newsRoutes from "./routes/newsRoutes.js";
import verifyRoutes from "./routes/verifyRoutes.js";
import deepfakeRoutes from "./routes/deepfakeRouter.js";

// import deepfakeRoutes from "./routes/deepfakeRoutes.js";

// app.use("/api/deepfake", deepfakeRoutes);

const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("TruthLens Backend is Running 🚀");
});

console.log("ENV FULL:", process.env.NEWS_API_KEY);
console.log("KEY:", process.env.OPENAI_API_KEY);
console.log("HF KEY:", process.env.HF_API_KEY);

app.use("/api/news", newsRoutes);
app.use("/api/verify", verifyRoutes);
app.use("/api/deepfake", deepfakeRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});