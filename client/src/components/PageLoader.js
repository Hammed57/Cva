import React from "react";
import LogoMark from "../assets/icons/cva-logo-mark.png";
import "./PageLoader.css";

function PageLoader({ overlay = false, fadingOut = false }) {
  return (
    <div
      className={`cva-loader ${overlay ? "is-overlay" : "is-inline"} ${
        fadingOut ? "is-fading" : ""
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading CVA Group"
    >
      <div className="cva-loader-inner">
        <div className="cva-loader-emblem">
          <span className="cva-loader-ring" aria-hidden="true" />
          <img
            src={LogoMark}
            alt=""
            width="40"
            height="40"
            className="cva-loader-logo"
          />
        </div>
        <p className="cva-loader-title">CVA Group</p>
        <div className="cva-loader-track" aria-hidden="true">
          <span className="cva-loader-bar" />
        </div>
      </div>
    </div>
  );
}

export default PageLoader;
