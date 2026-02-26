
import express from "express";
import { verifyNews } from "../controllers/verifyController.js";

const router = express.Router();

router.post("/", verifyNews);

export default router;

// import dotenv from "dotenv";
// dotenv.config();

// import express from "express";
// import OpenAI from "openai";

// const router = express.Router();

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// router.post("/", async (req, res) => {
//   const { text } = req.body;

//   try {
//     const response = await openai.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "system",
//           content:
//             "You are a professional fact-checking AI. Respond in this format:\nVerdict: Real/Fake/Uncertain\nReason: <short explanation>\nConfidence: <percentage>"
//         },
//         {
//           role: "user",
//           content: text
//         }
//       ]
//     });

//     res.json({ result: response.choices[0].message.content });

//   } catch (error) {
//     console.error("AI Error:", error);
//     res.status(500).json({ error: "Verification failed" });
//   }
// });

// export default router;

