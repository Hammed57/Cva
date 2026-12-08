import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { SERVICES_DATA } from "../data/cvaData";
import "./Services.css";

function Services() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.hash]);

  return (
    <div className="services-page">
      <section className="page-header-band">
        <div className="cva-container">
          <span className="section-kicker">Capabilities &amp; Advisory</span>
          <h1>Our Services</h1>
          <p>
            Structured agribusiness development, project coordination, production
            systems support, value addition, and enterprise advisory designed for
            commercial viability.
          </p>

          <nav className="cva-services-jump-nav" aria-label="Service sections">
            {SERVICES_DATA.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="cva-services-jump-link"
              >
                {service.number}. {service.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="cva-services-list-wrapper">
        {SERVICES_DATA.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`section-block cva-service-detail-section ${
                idx % 2 === 0 ? "section-surface-white" : "section-surface-tint"
              }`}
              aria-labelledby={`${service.id}-heading`}
            >
              <div className="cva-container">
                <div
                  className={`cva-service-detail-grid ${
                    isReversed ? "is-reversed" : ""
                  }`}
                >
                  <div className="cva-service-detail-body">
                    <span className="cva-service-detail-num">
                      {service.number} · Service Area
                    </span>
                    <h2
                      id={`${service.id}-heading`}
                      className="cva-service-detail-title"
                    >
                      {service.title}
                    </h2>
                    <p className="cva-service-detail-summary">
                      {service.summary}
                    </p>

                    <div className="cva-service-deliverables">
                      <h3>Key Focus Areas</h3>
                      <ul>
                        {service.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <Link to="/contact" className="editorial-link">
                      Enquire About {service.title}
                      <FiArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="cva-service-detail-media image-fallback-frame">
                    <img
                      src={service.image}
                      alt={service.alt}
                      className={service.imageClass || undefined}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom Services CTA */}
      <section className="section-block section-surface-dark">
        <div className="cva-container cva-services-cta-inner">
          <div>
            <span className="section-kicker">Project Enquiries</span>
            <h2 className="section-heading">
              Need Structured Support for an Agribusiness Initiative?
            </h2>
            <p className="section-lead">
              Share your project goals, farm concept, or value-chain requirements with
              our Port Harcourt advisory and operations team.
            </p>
          </div>
          <Link to="/contact" className="btn-light-cva">
            <span>Discuss a Project</span>
            <span className="btn-circle-arrow" aria-hidden="true">
              <FiArrowUpRight />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Services;
