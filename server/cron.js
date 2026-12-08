import axios from 'axios';

async function fetchNews() {
  try {
    const baseUrl = process.env.SERVER_URL || 'http://localhost:3000';
    await axios.get(new URL('/api/news/fetch-news', baseUrl).toString());
    console.log(`✅ News fetched at ${new Date().toLocaleString()}`);
  } catch (err) {
    console.error('❌ Failed to fetch news:', err.message);
  }
}

fetchNews();
