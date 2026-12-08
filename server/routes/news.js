const express = require('express');
const router = express.Router();
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const API_KEY = process.env.NEWS_API_KEY;
const query = '(("agribusiness" OR "agricultural" OR "food processing" OR "commercial farming" OR "fish farming") AND (Nigeria OR Africa)) OR "water pH in aquaculture" OR "aquaculture Nigeria" OR "catfish farming"';
const NEWS_URL = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=en&sortBy=relevancy&pageSize=10&apiKey=${API_KEY}`;

const RELEVANT_TOPIC_RE = /\b(agribusiness|agriculture|agricultural|aquaculture|fish\s*farm(?:ing)?|catfish|tilapia|food\s*processing|value\s*chain|water\s*ph|crop\s*production|farming)\b/i;
const REGION_OR_TECH_RE = /\b(nigeria|nigerian|africa|african|west\s*africa|water\s*ph|aquaculture|catfish|cassava|cocoa|rice)\b/i;
const EXCLUDE_RE = /\b(presbyopia|garment|eyeglasses|spectacles|bjp|estranged|divorce|celebrity|cricket|premier\s*league|nba|nfl|bitcoin|crypto|horoscope|newfoundland|scottish\s*castle|shooting\s*lodge|on\s*.*\s*dime|fda|recall|herring|andhra\s*pradesh|telangana|naidu|usda)\b/i;

function filterRelevantArticles(articles) {
  if (!Array.isArray(articles)) return [];
  return articles.filter((article) => {
    if (!article || !article.title || article.title === '[Removed]') return false;
    const text = `${article.title} ${article.description || ''}`;
    return RELEVANT_TOPIC_RE.test(text) && REGION_OR_TECH_RE.test(text) && !EXCLUDE_RE.test(text);
  });
}

router.get('/fetch-news', async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(200).json({ message: 'NEWS_API_KEY not configured', count: 0 });
    }
    const response = await axios.get(NEWS_URL);
    const articles = filterRelevantArticles(response.data.articles);

    fs.writeFileSync(path.join('data', 'news.json'), JSON.stringify(articles, null, 2));

    res.status(200).json({ message: 'News fetched and saved', count: articles.length });
  } catch (error) {
    console.error('Error fetching news:', error.message);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

router.get('/blog', async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(200).json({ status: 'ok', articles: [] });
    }
    const response = await axios.get(NEWS_URL);
    const articles = filterRelevantArticles(response.data.articles);
    res.status(200).json({ status: 'ok', totalResults: articles.length, articles });
  } catch (error) {
    console.log('Error fetching blog:', error?.message);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

module.exports = router;
