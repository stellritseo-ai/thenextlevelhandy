import React from "react";
import Link from "next/link";

const SERVICE_CITIES = [
  "Kankakee, IL",
  "Bourbonnais, IL",
  "Momence, IL",
  "Manteno, IL",
  "Grant Park, IL",
  "Herscher, IL",
  "Bonfield, IL",
  "Aroma Park, IL",
  "Hopkins Park, IL",
  "Reddick, IL",
  "Chebanse, IL",
  "St. Anne, IL",
];

export default function ServiceAreasSection() {
  const address = "349 S Fulton Ave Bradley, IL 60915-2319";
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    address
  )}&t=m&z=13&output=embed&iwloc=near`;
  const directionsHref = `https://maps.google.com/?q=${encodeURIComponent(
    address
  )}`;

  return (
    <section className="nlh-areas2-section" aria-label="Service Areas">
      <div className="nlh-areas2-container">
        <div className="nlh-areas2-grid">
          {/* Left Column: Framed Interactive Google Map Showcase */}
          <div className="nlh-areas2-map-col">
            <div className="nlh-areas2-map-card">
              <iframe
                loading="lazy"
                src={mapSrc}
                title={address}
                aria-label={address}
                className="nlh-areas2-map-iframe"
              />

              {/* Top-Left Live Coverage Chip */}
              <div className="nlh-areas2-top-chip">
                <span className="nlh-areas2-green-dot" aria-hidden="true" />
                <span>Active Coverage · 20-Mile Radius</span>
              </div>

              {/* Bottom Frosted Hub Card */}
              <div className="nlh-areas2-hub-card">
                <div className="nlh-areas2-hub-left">
                  <span className="nlh-areas2-hub-icon" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div>
                    <span className="nlh-areas2-hub-title">
                      Primary Hub: Bradley, IL
                    </span>
                    <span className="nlh-areas2-hub-sub">
                      349 S Fulton Ave, Bradley, IL 60915
                    </span>
                  </div>
                </div>

                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nlh-areas2-dir-link"
                >
                  Directions ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Eyebrow, Headline, 12-City 3x4 Grid & CTA */}
          <div className="nlh-areas2-content">
            <div className="nlh-areas2-badge">
              <span className="nlh-areas2-badge-dot" aria-hidden="true" />
              <span>Service Areas</span>
            </div>

            <h2 className="nlh-areas2-title">
              Proudly Serving{" "}
              <span className="nlh-areas2-accent">
                Bradley, IL &amp; Surrounding Areas
              </span>
            </h2>

            <div className="nlh-areas2-bars" aria-hidden="true">
              <span className="nlh-areas2-bar-primary" />
              <span className="nlh-areas2-bar-secondary" />
            </div>

            <p className="nlh-areas2-desc">
              From prompt home repairs to comprehensive property remodels, we
              bring 30 years of master craftsmanship directly to your doorstep
              across Bradley, Bourbonnais, and Kankakee County.
            </p>

            {/* Uniform 3x4 Community Pills Grid */}
            <div className="nlh-areas2-cities-grid">
              {SERVICE_CITIES.map((city) => (
                <div key={city} className="nlh-areas2-city-pill">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="nlh-areas2-city-pin"
                    aria-hidden="true"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{city}</span>
                </div>
              ))}
            </div>

            {/* Action Row */}
            <div className="nlh-areas2-actions">
              <Link href="/free-estimate/" className="nlh-areas2-btn-primary">
                <span>Schedule Free Estimate</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>

              <a href="tel:(815) 401-2059" className="nlh-areas2-call-link">
                Or call <strong>(815) 401-2059</strong>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
