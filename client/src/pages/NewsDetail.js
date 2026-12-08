import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { EDITORIAL_INSIGHTS } from "../data/cvaData";
import "./NewsPage.css";

function NewsDetail() {
  const { slug } = useParams();
  const article = EDITORIAL_INSIGHTS.find((item) => item.id === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="news-detail-page">
        <section className="page-header-band">
          <div className="cva-container">
            <span className="section-kicker">News &amp; Insights</span>
            <h1>Article Not Found</h1>
            <p>The requested publication could not be located.</p>
          </div>
        </section>
        <section className="section-block section-surface-white">
          <div className="cva-container">
            <Link to="/news" className="btn-primary-cva">
              <FiArrowLeft aria-hidden="true" />
              <span>Return to News &amp; Insights</span>
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const related = EDITORIAL_INSIGHTS.filter((item) => item.id !== article.id).slice(0, 3);

  return (
    <div className="news-detail-page">
      <section className="page-header-band cva-article-header-band">
        <div className="cva-container">
          <Link to="/news" className="cva-article-back-link">
            <FiArrowLeft aria-hidden="true" />
            <span>Back to News &amp; Insights</span>
          </Link>
          <div className="cva-article-meta-line is-inverse">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="cva-article-detail-title">{article.title}</h1>
        </div>
      </section>

      <article className="section-block section-surface-white">
        <div className="cva-container cva-article-reader-shell">
          <div className="cva-article-hero-image image-fallback-frame">
            <img
              src={article.image}
              alt={article.alt}
              className={article.imageClass || undefined}
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="cva-article-prose">
            <p className="cva-article-standfirst">{article.excerpt}</p>
            {article.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="cva-article-cta-strip">
            <div>
              <h3>Have an Agribusiness Project in View?</h3>
              <p>
                Speak with CVA Group about project development, production systems, or
                value-chain advisory.
              </p>
            </div>
            <Link to="/contact" className="btn-primary-cva">
              <span>Discuss a Project</span>
              <span className="btn-circle-arrow" aria-hidden="true">
                <FiArrowUpRight />
              </span>
            </Link>
          </div>
        </div>
      </article>

      <section className="section-block section-surface-tint">
        <div className="cva-container">
          <h2 className="cva-related-heading">More Reference Briefs</h2>
          <div className="cva-related-grid">
            {related.map((item) => (
              <article key={item.id} className="cva-news-card">
                <div className="cva-news-card-media image-fallback-frame">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className={item.imageClass || undefined}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="cva-news-card-body">
                  <div className="cva-article-meta-line">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.date}</span>
                  </div>
                  <h3 className="cva-news-card-title">{item.title}</h3>
                  <p className="cva-news-card-excerpt">{item.excerpt}</p>
                  <div className="cva-news-card-footer">
                    <Link to={`/news/${item.id}`} className="editorial-link">
                      Read Brief
                      <FiArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default NewsDetail;
