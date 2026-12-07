import React from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="not-found-page">
      <section className="page-header-band">
        <div className="cva-container">
          <span className="section-kicker">404</span>
          <h1>Page Not Found</h1>
          <p>
            The requested page is unavailable or has been moved within the CVA Group
            website.
          </p>
        </div>
      </section>

      <section className="section-block section-surface-white">
        <div className="cva-container cva-notfound-actions">
          <Link to="/" className="btn-primary-cva">
            <FiArrowLeft aria-hidden="true" />
            <span>Return to Homepage</span>
          </Link>
          <Link to="/services" className="btn-secondary-cva">
            <span>Explore Services</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default NotFound;
