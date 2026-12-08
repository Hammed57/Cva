import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import Hero from "../components/Hero";
import DivisionCarousel from "../components/DivisionCarousel";
import GallerySection from "../components/GallerySection";
import {
  APPROACH_STAGES,
  COMPANY_INFO,
  IMAGES,
  SERVICES_DATA,
  WHY_CHOOSE_CVA
} from "../data/cvaData";
import "./Home.css";

function Home() {
  const location = useLocation();
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (location.hash === "#gallery") {
      const target = document.getElementById("gallery");
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  return (
    <div className="home-page">
      {/* A. Hero Section */}
      <Hero />

      {/* B. Company Introduction */}
      <section className="section-block cva-intro-section" aria-labelledby="intro-heading">
        <div className="cva-container">
          <div className="cva-intro-split">
            <div className="cva-intro-left">
              <span className="section-kicker">Who We Are</span>
              <h2 id="intro-heading" className="cva-intro-heading">
                Structuring Agricultural Potential into Viable Enterprises
              </h2>
            </div>

            <div className="cva-intro-right">
              <p className="cva-intro-copy">
                CVA Group is an agribusiness and enterprise development platform
                operating from Port Harcourt, Rivers State, Nigeria. Through our
                registered operating company, {COMPANY_INFO.operatingCompany} (
                {COMPANY_INFO.rcNumber}), we transform agricultural opportunities into
                structured, commercially viable enterprises across Nigeria and wider
                African markets.
              </p>
              <p className="cva-intro-copy">
                Rather than treating farming in isolation, our work links technical
                feasibility, disciplined production systems, post-harvest value
                addition, and structured market access to build stronger agricultural
                value chains.
              </p>
              <Link to="/about" className="btn-secondary-cva">
                <span>Learn About CVA Group</span>
                <FiArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="cva-intro-pillars">
            <div className="cva-pillar-card">
              <span className="cva-pillar-num">01</span>
              <h3>Enterprise Focus</h3>
              <p>
                Structuring agricultural ventures around clear commercial viability,
                governance, and operational discipline.
              </p>
            </div>
            <div className="cva-pillar-card is-highlighted">
              <span className="cva-pillar-num">02</span>
              <h3>End-to-End Value Chains</h3>
              <p>
                Connecting project planning and primary production to processing,
                aggregation, and dependable off-takers.
              </p>
            </div>
            <div className="cva-pillar-card">
              <span className="cva-pillar-num">03</span>
              <h3>Production Discipline</h3>
              <p>
                Supporting aquaculture, crop cultivation, and integrated farm operations
                with practical, repeatable systems.
              </p>
            </div>
            <div className="cva-pillar-card">
              <span className="cva-pillar-num">04</span>
              <h3>Regional Reach</h3>
              <p>
                Headquartered in Port Harcourt to serve agricultural promoters and
                markets across Nigeria and Africa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Product & Business Categories Slider */}
      <DivisionCarousel />

      {/* D. Our Services Overview */}
      <section
        className="section-block section-surface-tint cva-home-services"
        aria-labelledby="home-services-heading"
      >
        <div className="cva-container">
          <div className="cva-section-top">
            <div>
              <span className="section-kicker">Core Capabilities</span>
              <h2 id="home-services-heading" className="section-heading">
                Our Services
              </h2>
            </div>
            <Link to="/services" className="editorial-link">
              View Full Services Scope
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          <div className="cva-home-services-grid">
            {SERVICES_DATA.map((service, idx) => (
              <article
                key={service.id}
                className={`cva-home-service-card ${
                  idx === 0 ? "is-featured" : ""
                }`}
              >
                <div className="cva-home-service-top">
                  <span className="cva-service-index">{service.number}.</span>
                  <h3 className="cva-home-service-title">{service.title}</h3>
                </div>
                <p className="cva-home-service-summary">{service.summary}</p>
                <ul className="cva-home-service-highlights">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link
                  to={`/services#${service.id}`}
                  className="editorial-link cva-home-service-link"
                >
                  Explore Service
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Our Approach (7-Stage Visual Timeline) */}
      <section
        className="section-block section-surface-dark cva-approach-section"
        aria-labelledby="approach-heading"
      >
        <div className="cva-container">
          <div className="cva-approach-header">
            <div>
              <span className="section-kicker">Execution Methodology</span>
              <h2 id="approach-heading" className="section-heading">
                Our Seven-Stage Project Development Approach
              </h2>
            </div>
            <p className="section-lead cva-approach-lead">
              A disciplined progression from initial opportunity appraisal to scalable
              commercial operations across the agricultural value chain.
            </p>
          </div>

          <div
            className="cva-approach-timeline"
            aria-label="Seven-stage project development timeline"
          >
            {APPROACH_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  className={`cva-stage-card ${isSelected ? "is-active" : ""}`}
                  onClick={() => setActiveStage(idx)}
                  aria-pressed={isSelected}
                >
                  <span className="cva-stage-step">{stage.step}</span>
                  <h3 className="cva-stage-title">{stage.title}</h3>
                  <p className="cva-stage-desc">{stage.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. Integrated Gallery */}
      <GallerySection />

      {/* G. Why Choose CVA Group */}
      <section
        className="section-block section-surface-tint cva-why-section"
        aria-labelledby="why-heading"
      >
        <div className="cva-container">
          <div className="cva-why-grid">
            <div className="cva-why-media-col">
              <span className="section-kicker">Why CVA Group</span>
              <h2 id="why-heading" className="section-heading">
                Built for Serious Commercial Agribusiness
              </h2>
              <p className="section-lead cva-why-lead">
                We combine practical agricultural sector understanding with structured
                enterprise thinking to guide projects from concept to market.
              </p>
              <div className="cva-why-photo image-fallback-frame">
                <img
                  src={IMAGES.treeNursery}
                  alt="Shaded commercial tree-crop seedling nursery managed under structured farm systems"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="cva-why-list">
              {WHY_CHOOSE_CVA.map((item) => (
                <div key={item.number} className="cva-why-item">
                  <span className="cva-why-num">{item.number}</span>
                  <div>
                    <h3 className="cva-why-item-title">{item.title}</h3>
                    <p className="cva-why-item-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. Final CTA */}
      <section className="section-block cva-final-cta" aria-labelledby="cta-heading">
        <div className="cva-container">
          <div className="cva-final-cta-box">
            <div className="cva-final-cta-copy">
              <span className="section-kicker">Partner With CVA Group</span>
              <h2 id="cta-heading" className="cva-final-cta-heading">
                Let's Build the Future of Agribusiness Together.
              </h2>
              <p className="cva-final-cta-text">
                Speak with our team about agricultural project development, production
                systems support, value-chain partnerships, or commercial advisory in
                Nigeria and across Africa.
              </p>
            </div>
            <div className="cva-final-cta-action">
              <Link to="/contact" className="btn-light-cva">
                <span>Discuss a Project</span>
                <span className="btn-circle-arrow" aria-hidden="true">
                  <FiArrowUpRight />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
