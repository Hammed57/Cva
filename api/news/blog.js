// Vercel Serverless API for News/Blog
export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-Type, Date, X-Api-Version');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    try {
      const API_KEY = process.env.NEWS_API_KEY;
      if (!API_KEY) {
        return res.status(200).json({ status: 'ok', articles: [] });
      }
      const query = '(("agribusiness" OR "agricultural" OR "food processing" OR "commercial farming" OR "fish farming") AND (Nigeria OR Africa)) OR "water pH in aquaculture" OR "aquaculture Nigeria" OR "catfish farming"';
      const NEWS_URL = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=en&sortBy=relevancy&pageSize=10&apiKey=${API_KEY}`;

      const response = await fetch(NEWS_URL);
      const data = await response.json();

      const RELEVANT_TOPIC_RE = /\b(agribusiness|agriculture|agricultural|aquaculture|fish\s*farm(?:ing)?|catfish|tilapia|food\s*processing|value\s*chain|water\s*ph|crop\s*production|farming)\b/i;
      const REGION_OR_TECH_RE = /\b(nigeria|nigerian|africa|african|west\s*africa|water\s*ph|aquaculture|catfish|cassava|cocoa|rice)\b/i;
      const EXCLUDE_RE = /\b(presbyopia|garment|eyeglasses|spectacles|bjp|estranged|divorce|celebrity|cricket|premier\s*league|nba|nfl|bitcoin|crypto|horoscope|newfoundland|scottish\s*castle|shooting\s*lodge|on\s*.*\s*dime|fda|recall|herring|andhra\s*pradesh|telangana|naidu|usda)\b/i;

      const filteredArticles = Array.isArray(data.articles)
        ? data.articles.filter((article) => {
            if (!article || !article.title || article.title === '[Removed]') return false;
            const text = `${article.title} ${article.description || ''}`;
            return RELEVANT_TOPIC_RE.test(text) && REGION_OR_TECH_RE.test(text) && !EXCLUDE_RE.test(text);
          })
        : [];

      return res.status(200).json({
        status: data.status || 'ok',
        totalResults: filteredArticles.length,
        articles: filteredArticles
      });
    } catch (error) {
      console.error('Error fetching news:', error.message);
      return res.status(500).json({ error: 'Failed to fetch news' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
