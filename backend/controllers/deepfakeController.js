import axios from "axios";

export const verifyImage = async (req, res) => {
  try {
    const imageBuffer = req.file.buffer;

    const response = await axios.post(
      "https://router.huggingface.co/hf-inference/models/dima806/deepfake_vs_real_image_detection",
      imageBuffer,
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/octet-stream"
        }
      }
    );

    const result = response.data;

    const bestMatch = result.reduce((prev, current) =>
      prev.score > current.score ? prev : current
    );

    res.json({
      prediction: bestMatch.label,
      confidence: (bestMatch.score * 100).toFixed(2) + "%"
    });

  } catch (error) {
    console.error("FULL ERROR:", error.response?.data || error.message);
    res.status(500).json({ message: "Error verifying image" });
  }
};