import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { COMPANY_INFO, CORE_VALUES, IMAGES } from "../data/cvaData";
import "./About.css";

function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      {/* Header Band */}
      <section className="page-header-band">
        <div className="cva-container">
          <span className="section-kicker">Corporate Profile</span>
          <h1>About CVA Group</h1>
          <p>
            An agribusiness and enterprise development platform transforming agricultural
            opportunities into structured, commercially viable enterprises across Nigeria
            and wider African markets.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-block section-surface-white">
        <div className="cva-container">
          <div className="cva-about-overview-grid">
            <div className="cva-about-overview-text">
              <span className="section-kicker">Company Overview</span>
              <h2 className="section-heading">
                Building Value. Creating Impact.
              </h2>
              <p>
                CVA Group is an agribusiness-focused enterprise development company
                operating from Port Harcourt, Rivers State, Nigeria, through its
                registered operating entity, {COMPANY_INFO.operatingCompany} (
                {COMPANY_INFO.rcNumber}).
              </p>
              <p>
                We work with agricultural promoters, investors, landowners, and sector
                operators to bridge the gap between raw agricultural potential and
                disciplined commercial operations. Rather than operating as a produce
                reseller or isolated farm, CVA Group brings structured project planning,
                production systems support, value-chain linkage, and commercial advisory
                together under one roof.
              </p>

              <div className="cva-about-facts">
                <div className="cva-about-fact-row">
                  <span className="cva-fact-label">Operating Entity</span>
                  <span className="cva-fact-value">
                    {COMPANY_INFO.operatingCompany}
                  </span>
                </div>
                <div className="cva-about-fact-row">
                  <span className="cva-fact-label">Registration</span>
                  <span className="cva-fact-value">{COMPANY_INFO.rcNumber}</span>
                </div>
                <div className="cva-about-fact-row">
                  <span className="cva-fact-label">Headquarters</span>
                  <span className="cva-fact-value">{COMPANY_INFO.address}</span>
                </div>
              </div>
            </div>

            <div className="cva-about-overview-media image-fallback-frame">
              <img
                src={IMAGES.concreteFacility}
                alt="CVA indoor commercial concrete aquaculture tank facility"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Purpose, Mission & Vision */}
      <section className="section-block section-surface-tint">
        <div className="cva-container">
          <div className="cva-pmv-grid">
            <article className="cva-pmv-card">
              <span className="cva-pmv-num">01</span>
              <h2>Our Purpose</h2>
              <p>
                To unlock sustainable economic value across agriculture by turning
                under-structured farming and post-harvest opportunities into organized,
                commercially resilient enterprises that support food security and local
                prosperity.
              </p>
            </article>

            <article className="cva-pmv-card">
              <span className="cva-pmv-num">02</span>
              <h2>Our Mission</h2>
              <p>
                To develop, structure, and support commercially viable agribusinesses
                through disciplined project planning, practical production systems,
                post-harvest value addition, market access coordination, and enterprise
                advisory.
              </p>
            </article>

            <article className="cva-pmv-card">
              <span className="cva-pmv-num">03</span>
              <h2>Our Vision</h2>
              <p>
                To be a trusted agribusiness and enterprise development partner across
                Nigeria and Africa—recognized for building productive agricultural
                ventures and connected value chains that endure.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-block section-surface-white">
        <div className="cva-container">
          <div className="cva-values-header">
            <div>
              <span className="section-kicker">Guiding Principles</span>
              <h2 className="section-heading">Our Core Values</h2>
            </div>
            <p className="section-lead">
              Seven operational principles that govern how CVA Group evaluates projects,
              manages resources, and collaborates with partners.
            </p>
          </div>

          <div className="cva-values-grid">
            {CORE_VALUES.map((value, idx) => (
              <article key={value.title} className="cva-value-card">
                <span className="cva-value-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Geographic Focus */}
      <section className="section-block section-surface-tint">
        <div className="cva-container">
          <div className="cva-leadership-grid">
            <div className="cva-leadership-card">
              <span className="section-kicker">Leadership</span>
              <h2>{COMPANY_INFO.chairman.name}</h2>
              <p className="cva-leadership-role">Chairman, CVA Group</p>
              <p className="cva-leadership-bio">{COMPANY_INFO.chairman.summary}</p>
            </div>

            <div className="cva-geo-card">
              <span className="section-kicker">Geographic Focus</span>
              <h2>Nigeria &amp; Wider African Markets</h2>
              <p>
                Headquartered in Port Harcourt, Rivers State, Nigeria, CVA Group is
                positioned at the heart of the Niger Delta and southern Nigeria's
                agricultural and commercial corridor.
              </p>
              <p>
                Our mandate extends beyond Port Harcourt to serve agricultural
                projects, value-chain partnerships, and enterprise development
                initiatives across Nigeria and wider African markets—connecting
                regional production potential to structured commercial demand.
              </p>
              <div className="cva-geo-actions">
                <Link to="/services" className="btn-primary-cva">
                  <span>Explore Our Services</span>
                  <span className="btn-circle-arrow" aria-hidden="true">
                    <FiArrowUpRight />
                  </span>
                </Link>
                <Link to="/contact" className="btn-secondary-cva">
                  <span>Contact Our Office</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
