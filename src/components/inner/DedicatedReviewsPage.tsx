import React from "react";
import ReviewsEmbed from "@/components/ReviewsEmbed";
import CtaSection from "@/components/home/CtaSection";
import PageHeader from "./PageHeader";
import { extractPageContent, PageContentNode } from "./extractPageContent";

const PLATFORM_META: Record<
  "bbb" | "thumbtack" | "google",
  { badge: string; subtitle: string; score: string; accent: string }
> = {
  bbb: {
    badge: "BBB Accredited • A+ Rating",
    subtitle: "Verified Better Business Bureau customer feedback and ratings.",
    score: "A+ Accredited",
    accent: "#005A8B",
  },
  thumbtack: {
    badge: "Thumbtack Top Pro Reviews",
    subtitle: "Verified homeowner reviews directly from our Thumbtack profile.",
    score: "5.0 ★ Top Pro",
    accent: "#009FD9",
  },
  google: {
    badge: "Google 5-Star Verified Reviews",
    subtitle: "Authentic reviews from Bradley, Bourbonnais & Kankakee clients.",
    score: "5.0 ★ Google",
    accent: "#FF6B00",
  },
};

const RIBBON_VALUES = [
  "Expertise",
  "Quality",
  "Trust",
  "30 Years Of Experience",
  "Workmanship",
];

export default function DedicatedReviewsPage({
  pageTitle,
  elements,
}: {
  pageTitle: string;
  elements: PageContentNode[];
}) {
  const data = extractPageContent(elements, pageTitle);

  return (
    <div className="nlh-elec-page nlh-dp-page">
      <PageHeader
        eyebrow="100% Verified Client Testimonials"
        title={pageTitle}
        subtitle="Read verified reviews from homeowners and businesses across Bradley, Bourbonnais, and Kankakee who trust The Next Level Handyman LLC."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: pageTitle }]}
      />

      {/* Rating Summary Strip */}
      <section className="nlh-dp-proof-strip">
        <div className="nlh-dp-container">
          <div className="nlh-dp-rating-strip">
            <div className="nlh-dp-rating-main">
              <div className="nlh-dp-rating-stars" aria-label="5 out of 5 stars">
                {"★★★★★"}
              </div>
              <div>
                <div className="nlh-dp-rating-score">5.0 / 5.0 Client Rating</div>
                <div className="nlh-dp-rating-sub">
                  Verified across Google, Thumbtack &amp; Better Business Bureau
                </div>
              </div>
            </div>
            <div className="nlh-dp-rating-chips">
              <span className="nlh-dp-rating-chip">BBB A+ Accredited</span>
              <span className="nlh-dp-rating-chip">Thumbtack Verified</span>
              <span className="nlh-dp-rating-chip">Google 5-Star Rated</span>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Review Panels */}
      <section className="nlh-dp-section is-slate">
        <div className="nlh-dp-container">
          <div className="nlh-dp-reviews-stack">
            {data.reviewBlocks.map((block, idx) => {
              const meta = PLATFORM_META[block.kind];
              return (
                <div key={idx} className="nlh-dp-review-card">
                  <div className="nlh-dp-review-head">
                    <div className="nlh-dp-review-head-left">
                      <div className="nlh-dp-badge">
                        <span className="nlh-dp-badge-dot" aria-hidden="true" />
                        <span>{meta.badge}</span>
                      </div>
                      <h2 className="nlh-dp-h2">{block.heading}</h2>
                      <p className="nlh-dp-review-sub">{meta.subtitle}</p>
                    </div>

                    <div className="nlh-dp-review-head-right">
                      <span className="nlh-dp-score-pill">{meta.score}</span>
                      {block.leaveReviewUrl && (
                        <a
                          href={block.leaveReviewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nlh-dp-btn-primary"
                        >
                          <span>Leave Your Review</span>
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
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="nlh-dp-review-body">
                    <ReviewsEmbed kind={block.kind} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Luxury Midnight Navy Credibility Ribbon */}
      <div className="nlh-rev2-ribbon" aria-label="Core Values">
        <div className="nlh-rev2-ribbon-inner">
          {RIBBON_VALUES.map((val, idx) => (
            <React.Fragment key={val}>
              {idx > 0 && (
                <span className="nlh-rev2-ribbon-star" aria-hidden="true">
                  ★
                </span>
              )}
              <span className="nlh-rev2-ribbon-word">{val}</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <CtaSection />
    </div>
  );
}
