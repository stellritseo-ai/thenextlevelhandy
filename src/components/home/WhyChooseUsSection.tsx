import React from "react";
import Link from "next/link";

const TRUST_REASONS = [
  {
    id: "craftsmanship",
    title: "30 Years of Master Craftsmanship",
    text: "Ken’s vast experience means we’ve seen and solved it all, ensuring your project is done right the first time.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
      </svg>
    ),
  },
  {
    id: "accredited",
    title: "Fully Protected & Accredited",
    text: "We are Licensed, Insured, and Bonded for your peace of mind. Our BBB Accreditation reflects our commitment to integrity and customer trust.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    id: "comprehensive",
    title: "Comprehensive Service List",
    text: "From a simple door repair to a full kitchen remodel, we handle it all. You name it, we can fix it, build it, or install it.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    id: "specialists",
    title: "Residential & Commercial Specialists",
    text: "We expertly serve both homeowners and businesses, adapting our skills to meet your specific needs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
        <path d="M9 21v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6" />
      </svg>
    ),
  },
  {
    id: "convenience",
    title: "Commitment to Convenience",
    text: "We offer free estimates and work Monday through Saturday to accommodate your schedule.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

const METRICS = [
  { value: "30+", label: "Years Experience" },
  { value: "A+", label: "BBB Accredited" },
  { value: "100%", label: "Satisfaction" },
];

export default function WhyChooseUsSection() {
  return (
    <section className="nlh-why2-section" aria-label="Why Choose Us">
      <div className="nlh-why2-container">
        <div className="nlh-why2-grid">
          {/* Left Column: Editorial Headline, 5 Interactive Cards & Dual CTAs */}
          <div className="nlh-why2-content">
            <div className="nlh-why2-badge">
              <span className="nlh-why2-ping-wrap" aria-hidden="true">
                <span className="nlh-why2-ping-ring" />
                <span className="nlh-why2-ping-dot" />
              </span>
              <span>Why Choose Us</span>
            </div>

            <h2 className="nlh-why2-title">
              Why Homeowners &amp; Business Owners{" "}
              <span className="nlh-why2-accent">Trust Us</span>
            </h2>

            <div className="nlh-why2-bars" aria-hidden="true">
              <span className="nlh-why2-bar-primary" />
              <span className="nlh-why2-bar-secondary" />
            </div>

            <p className="nlh-why2-lead">
              We’ve built our reputation in Bradley, Bourbonnais, and Kankakee on doing every
              job right the first time—combining master-level craftsmanship, full licensing &amp;
              insurance, and honest upfront communication.
            </p>

            {/* 5 Interactive Reason Items */}
            <div className="nlh-why2-list">
              {TRUST_REASONS.map((reason) => (
                <div key={reason.id} className="nlh-why2-item">
                  <div className="nlh-why2-item-icon" aria-hidden="true">
                    {reason.icon}
                  </div>
                  <div className="nlh-why2-item-body">
                    <h3 className="nlh-why2-item-title">{reason.title}</h3>
                    <p className="nlh-why2-item-desc">{reason.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dual Action CTAs matching electrical/WhyChooseUs.tsx */}
            <div className="nlh-why2-actions">
              <Link href="/services/" className="nlh-why2-btn-dark">
                <span>Explore Services</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <a href="tel:(815) 401-2059" className="nlh-why2-btn-orange">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Call (815) 401-2059</span>
              </a>
            </div>
          </div>

          {/* Right Column: Framed Portrait Showcase + Floating Glass Card + 3 Metrics */}
          <div className="nlh-why2-media-col">
            <div className="nlh-why2-photo-card">
              <img
                src="/images/why-img.png"
                alt="Why Homeowners & Business Owners Trust The Next Level Handyman LLC"
                loading="lazy"
                className="nlh-why2-photo"
              />
              <div className="nlh-why2-photo-scrim" aria-hidden="true" />

              {/* Top-Left Verification Chip */}
              <div className="nlh-why2-top-chip">
                <span className="nlh-why2-star" aria-hidden="true">★</span>
                <span>BBB Accredited • Licensed &amp; Bonded</span>
              </div>

              {/* Bottom Frosted Glass Card (matching electrical/WhyChooseUs.tsx) */}
              <div className="nlh-why2-glass-card">
                <div className="nlh-why2-glass-left">
                  <span className="nlh-why2-glass-eyebrow">The Next Level Standard</span>
                  <div className="nlh-why2-glass-title">100% Satisfaction Guarantee</div>
                  <div className="nlh-why2-glass-sub">Owner Ken Farris on Every Job Site</div>
                </div>
                <span className="nlh-why2-glass-pill">30+ Yrs Exp</span>
              </div>
            </div>

            {/* 3-Column Trust Metrics Strip */}
            <div className="nlh-why2-metrics">
              {METRICS.map((m) => (
                <div key={m.label} className="nlh-why2-metric-card">
                  <span className="nlh-why2-metric-val">{m.value}</span>
                  <span className="nlh-why2-metric-label">{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
