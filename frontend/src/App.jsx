import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [inputNews, setInputNews] = useState("");
  const [verifyResult, setVerifyResult] = useState("");
  const [articles, setArticles] = useState([]);

  // 🔥 Added for Image Verification
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageResult, setImageResult] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:5000/api/news");
        console.log("DATA RECEIVED:", res.data);
        setArticles(res.data);
      } catch (error) {
        console.log("FRONTEND ERROR:", error);
      }
    };

    fetchNews();
  }, []);

  const verifyCustomNews = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/api/verify",
        { text: inputNews }
      );

      setVerifyResult(res.data.result);
    } catch (error) {
      console.log("Verify Error:", error);
    }
  };

  // 🔥 Image Verify Function Added
  const verifyImageHandler = async () => {
    if (!selectedImage) return;

    const formData = new FormData();
    formData.append("image", selectedImage);

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/api/deepfake",
        formData
      );

      setImageResult(JSON.stringify(res.data));
    } catch (error) {
      console.log("Image Verify Error:", error);
    }
  };

  return (
    <div className="app">

      <h1 className="title">TruthLens 🧠</h1>

      {/* VERIFY ARTICLE SECTION */}
      <div className="verify-container">
        <h2>Search Article</h2>

        <textarea
          rows="6"
          placeholder="Paste news here..."
          value={inputNews}
          onChange={(e) => setInputNews(e.target.value)}
          className="verify-textarea"
        />

        <button type="button" className="verify-btn" onClick={verifyCustomNews}>
          Verify
        </button>

        {verifyResult && (
          <div className="result-box">
            {verifyResult}
          </div>
        )}
      </div>

      {/* IMAGE VERIFY SECTION */}
      <div className="image-container">
        <h2>Verify Image (Deepfake Detection)</h2>

        <input
          type="file"
          accept="image/*"
          className="image-input"
          onChange={(e) => setSelectedImage(e.target.files[0])}
          
        />

        <button type="button" className="image-btn" onClick={verifyImageHandler}>
          Verify Image
        </button>

        {imageResult && (
          <div className="result-box">
            {imageResult}
          </div>
        )}
      </div>

      <h2 className="news-heading">Latest News</h2>

      <div className="news-container">
        {articles.length === 0 ? (
          <p>Loading news...</p>
        ) : (
          articles.map((news, index) => (
            <div key={index} className="news-card">
              <h3>
                <a href={news.url} target="_blank" rel="noopener noreferrer">
                  {news.title}
                </a>
              </h3>
              <p>{news.description || "No description available"}</p>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default App;