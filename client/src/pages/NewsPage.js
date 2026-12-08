import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FiArrowUpRight } from "react-icons/fi";
import API_BASE_URL from "../api/config";
import { EDITORIAL_INSIGHTS, IMAGES } from "../data/cvaData";
import "./NewsPage.css";

const CATEGORIES = [
  "All",
  "Business Insights",
  "Industry Updates",
  "Project Updates",
  "Company Announcements"
];

function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [industryArticles, setIndustryArticles] = useState([]);
  const [loadingIndustry, setLoadingIndustry] = useState(true);
  const [selectedExternal, setSelectedExternal] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let active = true;
    const fetchNews = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/news/blog`);
        if (!active) return;
        const raw = response.data && Array.isArray(response.data.articles)
          ? response.data.articles
          : [];
        const AGRI_RE = /\b(agribusiness|agriculture|agricultural|aquaculture|fish\s*farm(?:ing)?|catfish|tilapia|food\s*processing|value\s*chain|water\s*ph|crop\s*production|farming)\b/i;
        const NOISE_RE = /\b(newfoundland|scottish\s*castle|shooting\s*lodge|fda|recall|herring|andhra\s*pradesh|telangana|naidu|usda|presbyopia|bjp)\b/i;
        const formatted = raw
          .filter((article) => {
            if (!article || !article.title || article.title === "[Removed]") return false;
            const text = `${article.title} ${article.description || ""}`;
            return AGRI_RE.test(text) && !NOISE_RE.test(text);
          })
          .slice(0, 4)
          .map((article, index) => ({
            id: `industry-${index}`,
            type: "external",
            filterGroup: "Industry Updates",
            category: "Industry Update",
            title: article.title,
            excerpt:
              article.description ||
              "External agricultural industry report retrieved via News feed.",
            content: article.content || article.description || "",
            image: article.urlToImage || IMAGES.earthenPond,
            alt: article.title,
            date: article.publishedAt
              ? new Date(article.publishedAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                })
              : "Recent",
            source: (article.source && article.source.name) || "Industry Wire",
            url: article.url
          }));
        setIndustryArticles(formatted);
      } catch (err) {
        console.warn("Industry news feed unavailable:", err.message);
      } finally {
        if (active) setLoadingIndustry(false);
      }
    };

    fetchNews();
    return () => {
      active = false;
    };
  }, []);

  const briefArticles = useMemo(
    () =>
      EDITORIAL_INSIGHTS.map((item) => ({
        ...item,
        type: "internal",
        filterGroup: item.filterGroup || "Business Insights",
        source: "CVA Group Editorial"
      })),
    []
  );

  const combinedArticles = useMemo(() => {
    const all = [...briefArticles, ...industryArticles];
    if (activeCategory === "All") return all;
    return all.filter((item) => item.filterGroup === activeCategory);
  }, [activeCategory, briefArticles, industryArticles]);

  const featuredArticle = briefArticles[0];

  return (
    <div className="news-page">
      <section className="page-header-band">
        <div className="cva-container">
          <span className="section-kicker">Publications &amp; Sector Desk</span>
          <h1>News &amp; Insights</h1>
          <p>
            Agribusiness perspectives, value-chain reference briefs, and agricultural
            industry updates relevant to enterprise development in Nigeria and Africa.
          </p>
        </div>
      </section>

      <section className="section-block section-surface-white">
        <div className="cva-container">
          {/* Featured Reference Brief */}
          <article className="cva-featured-brief">
            <div className="cva-featured-media image-fallback-frame">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.alt}
                className={featuredArticle.imageClass || undefined}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="cva-featured-body">
              <div className="cva-article-meta-line">
                <span>{featuredArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredArticle.readTime}</span>
              </div>
              <h2>{featuredArticle.title}</h2>
              <p>{featuredArticle.excerpt}</p>
              <Link to={`/news/${featuredArticle.id}`} className="btn-primary-cva">
                <span>Read Article</span>
                <span className="btn-circle-arrow" aria-hidden="true">
                  <FiArrowUpRight />
                </span>
              </Link>
            </div>
          </article>

          {/* Filter Tabs */}
          <div className="cva-news-toolbar">
            <div
              className="cva-news-filters"
              role="tablist"
              aria-label="Filter news by category"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`cva-filter-tab ${
                    activeCategory === cat ? "is-active" : ""
                  }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Articles Grid / Empty State */}
          {loadingIndustry && activeCategory === "Industry Updates" ? (
            <div className="cva-news-empty">
              <p>Loading agricultural industry updates...</p>
            </div>
          ) : combinedArticles.length === 0 ? (
            <div className="cva-news-empty">
              <h3>No {activeCategory} Published Yet</h3>
              <p>
                Official {activeCategory.toLowerCase()} from CVA Group will appear here
                once published. In the meantime, explore our agribusiness reference
                briefs or contact our office directly.
              </p>
              <button
                type="button"
                className="btn-secondary-cva"
                onClick={() => setActiveCategory("All")}
              >
                View All Insights
              </button>
            </div>
          ) : (
            <div className="cva-news-grid">
              {combinedArticles.map((article) => (
                <article key={article.id} className="cva-news-card">
                  <div className="cva-news-card-media image-fallback-frame">
                    <img
                      src={article.image}
                      alt={article.alt}
                      className={article.imageClass || undefined}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = IMAGES.earthenPond;
                      }}
                    />
                  </div>
                  <div className="cva-news-card-body">
                    <div className="cva-article-meta-line">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                    </div>
                    <h3 className="cva-news-card-title">{article.title}</h3>
                    <p className="cva-news-card-excerpt">{article.excerpt}</p>
                    <div className="cva-news-card-footer">
                      {article.type === "internal" ? (
                        <Link
                          to={`/news/${article.id}`}
                          className="editorial-link"
                        >
                          Read Brief
                          <FiArrowUpRight aria-hidden="true" />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className="editorial-link cva-link-button"
                          onClick={() => setSelectedExternal(article)}
                        >
                          Read Summary
                          <FiArrowUpRight aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Reader Modal for External Industry Articles */}
      {selectedExternal && (
        <div
          className="cva-reader-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedExternal.title}
          onClick={() => setSelectedExternal(null)}
        >
          <div
            className="cva-reader-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cva-reader-modal-top">
              <div className="cva-article-meta-line">
                <span>{selectedExternal.source}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedExternal.date}</span>
              </div>
              <button
                type="button"
                className="cva-reader-close"
                onClick={() => setSelectedExternal(null)}
              >
                Close
              </button>
            </div>
            <h2>{selectedExternal.title}</h2>
            <p className="cva-reader-excerpt">{selectedExternal.excerpt}</p>
            {selectedExternal.url && (
              <a
                href={selectedExternal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-cva"
              >
                <span>Open Original Source</span>
                <span className="btn-circle-arrow" aria-hidden="true">
                  <FiArrowUpRight />
                </span>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NewsPage;
