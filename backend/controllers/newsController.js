import axios from "axios";

export const getNews = async (req, res) => {
  try {
    const response = await axios.get(
      `https://newsapi.org/v2/everything?q=india&sortBy=publishedAt&apiKey=${process.env.NEWS_API_KEY}`
    );
   console.log("API KEY:", process.env.NEWS_API_KEY);
    // console.log(response.data);

    res.json(response.data.articles);
  } catch (error) {
  console.log("FULL ERROR:", error.message);
  console.log("ERROR RESPONSE:", error.response?.data);
  res.status(500).json({ message: "Error fetching news" });
}
};