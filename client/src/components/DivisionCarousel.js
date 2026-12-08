import React, { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { BUSINESS_DIVISIONS } from "../data/cvaData";
import "./DivisionCarousel.css";

function DivisionCarousel() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanScrollPrev(track.scrollLeft > 8);
    setCanScrollNext(track.scrollLeft < maxScroll - 8);

    const cardWidth = track.firstElementChild
      ? track.firstElementChild.getBoundingClientRect().width + 24
      : 340;
    const idx = Math.min(
      BUSINESS_DIVISIONS.length - 1,
      Math.max(0, Math.round(track.scrollLeft / cardWidth))
    );
    setActiveIndex(idx);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateScrollState();
    track.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      track.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByStep = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 24 : 360;
    track.scrollBy({
      left: direction * step,
      behavior: "smooth"
    });
  };

  return (
    <section
      className="section-block section-surface-white cva-divisions-section"
      aria-labelledby="divisions-heading"
    >
      <div className="cva-container">
        <div className="cva-divisions-header">
          <div className="cva-divisions-intro">
            <span className="section-kicker">Business Structure &amp; Categories</span>
            <p className="cva-divisions-summary">
              Six specialized business categories organizing how CVA Group develops,
              produces, adds value, and connects agricultural enterprises to markets.
            </p>
            <Link to="/services" className="btn-primary-cva">
              <span>Explore Services</span>
              <span className="btn-circle-arrow" aria-hidden="true">
                <FiArrowUpRight />
              </span>
            </Link>
          </div>

          <div className="cva-divisions-title-col">
            <h2 id="divisions-heading" className="cva-divisions-heading">
              Integrated Platforms Across the Agribusiness Value Chain
            </h2>
            <div className="cva-carousel-controls">
              <span className="cva-carousel-counter" aria-live="polite">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(BUSINESS_DIVISIONS.length).padStart(2, "0")}
              </span>
              <div className="cva-carousel-buttons">
                <button
                  type="button"
                  className="cva-carousel-btn"
                  onClick={() => scrollByStep(-1)}
                  disabled={!canScrollPrev}
                  aria-label="Previous business category"
                >
                  <FiArrowLeft />
                </button>
                <button
                  type="button"
                  className="cva-carousel-btn"
                  onClick={() => scrollByStep(1)}
                  disabled={!canScrollNext}
                  aria-label="Next business category"
                >
                  <FiArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="cva-carousel-viewport">
        <div
          className="cva-carousel-track"
          ref={trackRef}
          role="region"
          aria-label="CVA Group business categories carousel"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") scrollByStep(1);
            if (e.key === "ArrowLeft") scrollByStep(-1);
          }}
        >
          {BUSINESS_DIVISIONS.map((division, idx) => (
            <article
              key={division.id}
              className={`cva-division-card ${idx % 2 === 1 ? "is-offset" : ""}`}
            >
              <Link to={division.link} className="cva-division-card-link">
                <div className="cva-division-media image-fallback-frame">
                  <img
                    src={division.image}
                    alt={division.alt}
                    className={division.imageClass || undefined}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="cva-division-scrim" aria-hidden="true" />
                  <div className="cva-division-overlay">
                    <span className="cva-division-index">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="cva-division-title">{division.title}</h3>
                    <p className="cva-division-desc">{division.description}</p>
                    <span className="cva-division-cta">
                      View Details
                      <FiArrowUpRight aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DivisionCarousel;
