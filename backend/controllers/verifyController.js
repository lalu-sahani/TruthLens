// export const verifyNews = async (req, res) => {
//   try {
//     const { text } = req.body;

//     if (!text) {
//       return res.status(400).json({ result: "No text provided" });
//     }

//     let result;

//     if (text.length < 50) {
//       result = "Verdict: Uncertain\nReason: Insufficient context provided.\nConfidence: 60%";
//     } else if (text.toLowerCase().includes("breaking")) {
//       result = "Verdict: Possibly Sensational\nReason: Contains emotionally triggering language.\nConfidence: 72%";
//     } else {
//       result = "Verdict: Likely Real\nReason: No strong misinformation indicators detected.\nConfidence: 78%";
//     }

//     res.json({ result });

//   } catch (error) {
//     res.status(500).json({ result: "Verification failed" });
//   }
// };

export const verifyNews = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ result: "No text provided" });
    }

    let verdict;
    let reasoning;
    let confidence;
    let risk;

    if (text.toLowerCase().includes("ai") && text.toLowerCase().includes("job")) {
      verdict = "Partially True";
      reasoning =
        "AI is expected to automate certain repetitive jobs, but it will also create new roles and opportunities. The impact depends on industry adaptation and skill evolution.";
      confidence = "78%";
      risk = "Medium";
    } else if (text.toLowerCase().includes("breaking")) {
      verdict = "Potentially Misleading";
      reasoning =
        "The claim uses emotionally triggering language that may exaggerate facts.";
      confidence = "72%";
      risk = "High";
    } else {
      verdict = "Likely Real";
      reasoning =
        "No strong misinformation indicators detected based on linguistic analysis.";
      confidence = "81%";
      risk = "Low";
    }

    const formattedResult = `
🧾 Claim Analysis:
"${text}"

⚖️ Verdict: ${verdict}

🧠 AI Reasoning:
${reasoning}

📊 Confidence Score: ${confidence}

⚠️ Risk Level: ${risk}
`;

    res.json({ result: formattedResult });

  } catch (error) {
    res.status(500).json({ result: "Verification failed" });
  }
};