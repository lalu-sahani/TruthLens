# 🕵️ TruthLens

TruthLens is an AI-powered web application that verifies the authenticity of news articles and images.  
It helps users detect whether a piece of content is **Real or Fake** using Machine Learning models.

---

## 🚀 Features

- 📰 Article Verification (Real vs Fake News Detection)
- 🖼 Image Authenticity Detection
- ⚡ Fast AI API Response
- 🎯 Confidence Score Display
- 🌐 Modern React Frontend
- 🔒 Secure Backend with Environment Variables

---

## 🧠 How It Works

TruthLens uses pre-trained Machine Learning models hosted on **Hugging Face Inference API**.

When a user:

- Submits an article → The text is sent to the ML model → The model returns:
  [
    { "label": "Real", "score": 0.99 },
    { "label": "Fake", "score": 0.01 }
  ]

- Uploads an image → The image is processed by the AI model → The model predicts whether it is Real or Fake along with a confidence score.

The prediction is based on trained deep learning models, not random outputs.

---

## 🛠 Tech Stack

### Frontend
- React.js
- Axios
- CSS / Tailwind (if used)

### Backend
- Node.js
- Express.js
- dotenv
- Hugging Face Inference API

### AI Model Hosting
- Hugging Face

---

## 📂 Project Structure

```
truthlens/
│
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── src/
│   └── package.json
│
└── README.md
```

---

## 🔐 Environment Variables

Create a `.env` file inside the backend folder:

```
HF_API_KEY=your_huggingface_api_key
```

---

## ▶️ How to Run Locally

### 1️⃣ Clone the Repository

```
git clone https://github.com/your-username/truthlens.git
cd truthlens
```

### 2️⃣ Start Backend

```
cd backend
npm install
node server.js
```

### 3️⃣ Start Frontend

Open new terminal:

```
cd frontend
npm install
npm start
```

---

## 📊 Example API Response

```
[
  {
    "label": "Real",
    "score": 0.9987
  },
  {
    "label": "Fake",
    "score": 0.0012
  }
]
```

The label with the higher score is considered the final prediction.

---

## 🎯 Future Improvements

- User authentication
- History tracking
- Advanced deepfake detection
- Deployment on Render / Vercel

---

## 📌 Author

Developed by Lalu Sahani 🚀  
BCA Student | Aspiring Developer

