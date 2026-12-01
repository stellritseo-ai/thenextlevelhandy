import React from "react";
import Link from "next/link";

const CTA_PERKS = [
  "30+ Years Master Craftsmanship",
  "Licensed, Bonded & Insured",
  "BBB Accredited (A+ Rating)",
  "100% Satisfaction Guarantee",
];

export default function CtaSection() {
  return (
    <section className="nlh-cta2-section" aria-label="Call to Action">
      <div className="nlh-cta2-container">
        <div className="nlh-cta2-banner">
          {/* Atmospheric Background Image + Rich Navy Scrim + Glow Orbs */}
          <div className="nlh-cta2-bg" aria-hidden="true">
            <img
              src="/images/estimate-bg.png"
              alt=""
              loading="lazy"
              className="nlh-cta2-bg-img"
            />
            <div className="nlh-cta2-bg-scrim" />
            <div className="nlh-cta2-glow-left" />
            <div className="nlh-cta2-glow-right" />
            <div className="nlh-cta2-top-sheen" />
          </div>

          <div className="nlh-cta2-grid">
            {/* Left Column: Headline, Description & 2x2 Trust Perks */}
            <div className="nlh-cta2-left">
              <div className="nlh-cta2-pill">
                <span className="nlh-cta2-ping-wrap" aria-hidden="true">
                  <span className="nlh-cta2-ping-ring" />
                  <span className="nlh-cta2-ping-dot" />
                </span>
                <span>Free On-Site Estimates • No Hidden Fees</span>
              </div>

              <h2 className="nlh-cta2-title">
                Book Your Free On-Site{" "}
                <span className="nlh-cta2-accent">Estimate Today</span>
              </h2>

              <p className="nlh-cta2-desc">
                Transform your property with professional, thorough
                craftsmanship—delivered by our licensed, insured, and
                experienced specialists.
              </p>

              <ul className="nlh-cta2-perks" role="list">
                {CTA_PERKS.map((perk) => (
                  <li key={perk} className="nlh-cta2-perk-item">
                    <span className="nlh-cta2-perk-icon" aria-hidden="true">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Frosted Action Pod */}
            <div className="nlh-cta2-right">
              <div className="nlh-cta2-action-card">
                <Link href="/free-estimate/" className="nlh-cta2-btn-primary">
                  <span>Book My Free Estimate</span>
                  <svg
                    width="16"
                    height="16"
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

                <a
                  href="tel:(815) 401-2059"
                  className="nlh-cta2-phone-card"
                  aria-label="Call The Next Level Handyman LLC at (815) 401-2059"
                >
                  <span className="nlh-cta2-phone-icon" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <div className="nlh-cta2-phone-meta">
                    <span className="nlh-cta2-phone-label">
                      Call Ken Directly
                    </span>
                    <span className="nlh-cta2-phone-num">(815) 401-2059</span>
                  </div>
                </a>

                <div className="nlh-cta2-availability">
                  <span className="nlh-cta2-green-dot" aria-hidden="true" />
                  <span>Serving Greater Bradley • Mon–Sat 8am–4pm</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
