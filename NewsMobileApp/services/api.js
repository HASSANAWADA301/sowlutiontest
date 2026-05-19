import axios from "axios";

const API_KEY = "68d6a16e18627f3d481ebf508d7484de";

export const fetchNews = async (query = "technology") => {
  try {
    const response = await axios.get(
      `https://gnews.io/api/v4/search?q=${query}&lang=en&token=${API_KEY}`
    );

    return response.data.articles;
  } catch (error) {
    console.log(error);
    return [];
  }
};