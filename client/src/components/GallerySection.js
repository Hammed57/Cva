import React, { useState, useEffect, useCallback } from "react";
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from "react-icons/fi";
import { GALLERY_ITEMS } from "../data/cvaData";
import "./GallerySection.css";

function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="section-block section-surface-white cva-gallery-section"
      aria-labelledby="gallery-heading"
    >
      <div className="cva-container">
        <div className="cva-gallery-header">
          <div>
            <span className="section-kicker">Operations &amp; Field Activity</span>
            <h2 id="gallery-heading" className="section-heading">
              Agribusiness Gallery
            </h2>
          </div>
          <p className="section-lead cva-gallery-lead">
            Visual documentation across agricultural project development, commercial
            aquaculture, irrigated crop cultivation, value addition, and supply-chain
            coordination. Select any photograph to enlarge.
          </p>
        </div>

        <div className="cva-gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="cva-gallery-card"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Enlarge photograph: ${item.title}`}
            >
              <div className="cva-gallery-thumb image-fallback-frame">
                <img
                  src={item.image}
                  alt={item.alt}
                  className={item.imageClass || undefined}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <span className="cva-gallery-zoom-hint" aria-hidden="true">
                  <FiMaximize2 />
                </span>
              </div>
              <div className="cva-gallery-meta">
                <span className="cva-gallery-category">{item.category}</span>
                <h3 className="cva-gallery-title">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="cva-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
        >
          <div
            className="cva-lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cva-lightbox-topbar">
              <span className="cva-lightbox-counter">
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(GALLERY_ITEMS.length).padStart(2, "0")} · {activeItem.category}
              </span>
              <button
                type="button"
                className="cva-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close image viewer"
              >
                <FiX />
              </button>
            </div>

            <div className="cva-lightbox-media">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="cva-lightbox-footer">
              <div>
                <h3 className="cva-lightbox-title">{activeItem.title}</h3>
                <p className="cva-lightbox-caption">{activeItem.caption}</p>
              </div>
              <div className="cva-lightbox-nav">
                <button
                  type="button"
                  className="cva-lightbox-nav-btn"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                >
                  <FiArrowLeft />
                </button>
                <button
                  type="button"
                  className="cva-lightbox-nav-btn"
                  onClick={showNext}
                  aria-label="Next photograph"
                >
                  <FiArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default GallerySection;
