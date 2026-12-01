import React from "react";
import Link from "next/link";
import ReviewsEmbed from "@/components/ReviewsEmbed";

const VALUE_BADGES = [
  "Expertise",
  "Quality",
  "Trust",
  "30 Years Of Experience",
  "Workmanship",
];

export default function ReviewsSection() {
  return (
    <>
      <section className="nlh-rev2-section" aria-label="Client Reviews">
        <div className="nlh-rev2-container">
          {/* Header Block */}
          <div className="nlh-rev2-header">
            <div className="nlh-rev2-badge">
              <span className="nlh-rev2-badge-dot" aria-hidden="true" />
              <span>Customer Testimonials</span>
            </div>

            <h2 className="nlh-rev2-title">
              100% Verified{" "}
              <span className="nlh-rev2-accent">Client Reviews</span>
            </h2>

            <div className="nlh-rev2-bars" aria-hidden="true">
              <span className="nlh-rev2-bar-primary" />
              <span className="nlh-rev2-bar-secondary" />
            </div>

            <p className="nlh-rev2-subtitle">
              See what your neighbors in Bradley, Bourbonnais, and Kankakee
              County say about Ken&apos;s master craftsmanship and reliability.
            </p>

            {/* Rating Summary Trust Bar */}
            <div className="nlh-rev2-summary-strip">
              <div className="nlh-rev2-summary-stars" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <svg
                    key={n}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#FBBF24"
                    aria-hidden="true"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
                <span className="nlh-rev2-summary-score">5.0</span>
              </div>
              <span className="nlh-rev2-summary-sep" aria-hidden="true">•</span>
              <span className="nlh-rev2-summary-label">
                Verified on Thumbtack, Google &amp; BBB (A+ Rated)
              </span>
              <span className="nlh-rev2-summary-sep" aria-hidden="true">•</span>
              <Link href="/reviews/" className="nlh-rev2-summary-link">
                View All Platforms →
              </Link>
            </div>
          </div>

          {/* Dual-Direction Infinite Review Marquee (Row 1 RTL, Row 2 LTR) */}
          <div className="nlh-rev2-embed-wrap">
            <ReviewsEmbed kind="thumbtack" layout="marquee" />
          </div>
        </div>
      </section>

      {/* Luxury Midnight Navy Value Ribbon */}
      <div className="nlh-rev2-ribbon" aria-label="Core Values Ribbon">
        <div className="nlh-rev2-ribbon-inner">
          {VALUE_BADGES.map((label, idx) => (
            <React.Fragment key={label}>
              <span className="nlh-rev2-ribbon-item">{label}</span>
              {idx < VALUE_BADGES.length - 1 && (
                <span className="nlh-rev2-ribbon-star" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
}
