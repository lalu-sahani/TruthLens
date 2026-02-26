import express from "express";
import multer from "multer";
import { verifyImage } from "../controllers/deepfakeController.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", upload.single("image"), verifyImage);

export default router;