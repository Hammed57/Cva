import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { COMPANY_INFO, IMAGES } from "../data/cvaData";
import "./Hero.css";

function Hero() {
  return (
    <section className="cva-hero-section">
      <div className="cva-container">
        <div className="cva-hero-frame">
          <img
            src={IMAGES.hero}
            alt="Commercial Nigerian agribusiness estate with irrigated crops, aquaculture ponds, and agricultural warehouses"
            className="cva-hero-bg"
            referrerPolicy="no-referrer"
          />
          <div className="cva-hero-scrim" aria-hidden="true" />

          <div className="cva-hero-content">
            <div className="cva-hero-main">
              <p className="cva-hero-kicker">
                {COMPANY_INFO.name} · {COMPANY_INFO.descriptor}
              </p>
              <h1 className="cva-hero-title">
                Building Sustainable Agribusinesses. Creating Lasting Value.
              </h1>
              <p className="cva-hero-subtitle">
                CVA Group develops agricultural opportunities into commercially viable
                enterprises through project development, production support, value-chain
                development and practical business advisory.
              </p>
              <div className="cva-hero-actions">
                <Link to="/services" className="btn-light-cva">
                  <span>Explore Our Services</span>
                  <span className="btn-circle-arrow" aria-hidden="true">
                    <FiArrowUpRight />
                  </span>
                </Link>
                <Link to="/contact" className="btn-outline-light-cva">
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>

            <aside className="cva-hero-aside" aria-label="Corporate profile highlight">
              <div className="cva-hero-aside-media">
                <img
                  src={IMAGES.cvaTeam}
                  alt="CVA Group leadership and operations team on site outside an aquaculture facility"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="cva-hero-aside-body">
                <p className="cva-hero-aside-eyebrow">{COMPANY_INFO.tagline}</p>
                <p className="cva-hero-aside-text">
                  Operating from Port Harcourt across Nigeria and wider African agricultural
                  markets.
                </p>
                <Link to="/about" className="cva-hero-aside-link">
                  About CVA Group
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;