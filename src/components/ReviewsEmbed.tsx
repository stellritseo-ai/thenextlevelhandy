"use client";

import React, { useState, useEffect } from "react";
import Script from "next/script";
import siteData from "@/data/siteData.json";

interface ReviewItem {
  id: string;
  user: string;
  user_photo: string;
  text: string;
  rating: string;
  date: string;
  reply?: string;
}

function StarRow({ rating, color = "#f6bb06" }: { rating: number; color?: string }) {
  const full = Math.round(rating);
  return (
    <div className="nlh-stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill={n <= full ? color : "#dcdce6"}
          aria-hidden="true"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({
  item,
  platform,
}: {
  item: ReviewItem;
  platform: "thumbtack" | "google";
}) {
  const [expanded, setExpanded] = useState(false);
  const text = item.text || "";
  const isLong = text.length > 180;
  const shownText = !isLong || expanded ? text : `${text.slice(0, 180).trim()}...`;
  const initials = (item.user || "C")
    .split(" ")
    .map((s) => s[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className={`nlh-review-card is-${platform}`}>
      <div className="nlh-review-header">
        <div className="nlh-review-avatar" aria-hidden="true">
          {initials}
        </div>
        <div className="nlh-review-meta">
          <div className="nlh-review-author">{item.user}</div>
          <div className="nlh-review-date">{item.date}</div>
        </div>
        <div className="nlh-review-badge" aria-label={platform}>
          {platform === "google" ? (
            <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
              />
              <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
              />
              <path
                fill="#FBBC05"
                d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
              />
            </svg>
          ) : (
            <span className="nlh-tt-pill" title="Verified on Thumbtack">
              T
            </span>
          )}
        </div>
      </div>

      <div className="nlh-review-stars-row">
        <StarRow
          rating={parseFloat(item.rating || "5")}
          color={platform === "thumbtack" ? "#009fd9" : "#f6bb06"}
        />
        <span className="nlh-verified-dot" title="Verified Review">
          ✓
        </span>
      </div>

      <p className="nlh-review-text">{shownText}</p>
      {isLong && (
        <button
          type="button"
          className="nlh-review-readmore"
          onClick={() => setExpanded((p) => !p)}
        >
          {expanded ? "Hide" : "Read more"}
        </button>
      )}

      {item.reply && (
        <div className="nlh-review-reply">
          <strong>Owner&apos;s reply:</strong> {item.reply}
        </div>
      )}
    </article>
  );
}

export default function ReviewsEmbed({
  kind,
  layout = "grid",
}: {
  kind: "thumbtack" | "google" | "bbb";
  layout?: "grid" | "marquee";
}) {
  const [visibleCount, setVisibleCount] = useState(6);
  const [elfsightLoaded, setElfsightLoaded] = useState(false);

  useEffect(() => {
    if (kind !== "bbb") return;
    const t = window.setTimeout(() => {
      const el = document.querySelector(
        ".elfsight-app-83492399-919a-4333-8bce-26a41020f932"
      );
      if (el && el.children.length > 0) {
        setElfsightLoaded(true);
      }
    }, 2500);
    return () => window.clearTimeout(t);
  }, [kind]);

  if (kind === "bbb") {
    return (
      <div className="nlh-bbb-reviews-wrap">
        <Script
          src="https://elfsightcdn.com/platform.js"
          strategy="lazyOnload"
          onLoad={() => {
            window.setTimeout(() => {
              const el = document.querySelector(
                ".elfsight-app-83492399-919a-4333-8bce-26a41020f932"
              );
              if (el && el.children.length > 0) {
                setElfsightLoaded(true);
              }
            }, 1200);
          }}
        />
        <div
          className="elfsight-app-83492399-919a-4333-8bce-26a41020f932"
          data-elfsight-app-lazy=""
        />
        {!elfsightLoaded && (
          <div className="nlh-bbb-summary-card">
            <img
              src="/images/bbb-logo.png"
              alt="BBB Accredited Business"
              width={64}
              height={78}
            />
            <div className="nlh-bbb-summary-info">
              <h3>The Next Level Handyman LLC — BBB Accredited Business</h3>
              <StarRow rating={5} color="#005a78" />
              <p>
                Licensed, Insured &amp; BBB Accredited in Bradley, IL — 30 Years of
                Trusted Craftsmanship.
              </p>
            </div>
            <a
              href="https://www.bbb.org/us/il/bradley/profile/handyman/the-next-level-handyman-llc-0654-1000104199"
              target="_blank"
              rel="noopener noreferrer"
              className="nlh-bbb-btn"
            >
              View BBB Profile
            </a>
          </div>
        )}
      </div>
    );
  }

  if (kind === "thumbtack") {
    const ttItems = (siteData.reviews.thumbtack.items as ReviewItem[])
      .filter((r) => parseFloat(r.rating) >= 4)
      .map((item) => ({ item, platform: "thumbtack" as const }));

    if (layout === "marquee") {
      const ggItems = (siteData.reviews.google.items as ReviewItem[]).map(
        (item) => ({ item, platform: "google" as const })
      );
      const combined = [...ttItems, ...ggItems];
      const mid = Math.ceil(combined.length / 2);
      const rowOneBase = combined.slice(0, mid);
      const rowTwoBase =
        combined.slice(mid).length >= 4
          ? combined.slice(mid)
          : [...combined.slice(mid), combined[0]];

      return (
        <div className="nlh-rev-marquee-shell">
          {/* Row 1: Right to Left Infinite */}
          <div
            className="nlh-rev-marquee-viewport"
            tabIndex={0}
            aria-label="Client Reviews Row 1"
          >
            <div className="nlh-rev-marquee-fade-left" aria-hidden="true" />
            <div className="nlh-rev-marquee-fade-right" aria-hidden="true" />
            <div className="nlh-rev-marquee-track is-rtl">
              {rowOneBase.map(({ item, platform }) => (
                <div
                  key={`r1-a-${platform}-${item.id}`}
                  className="nlh-rev-marquee-slide"
                >
                  <ReviewCard item={item} platform={platform} />
                </div>
              ))}
              {rowOneBase.map(({ item, platform }) => (
                <div
                  key={`r1-b-${platform}-${item.id}`}
                  className="nlh-rev-marquee-slide"
                  aria-hidden="true"
                >
                  <ReviewCard item={item} platform={platform} />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Left to Right Infinite */}
          <div
            className="nlh-rev-marquee-viewport"
            tabIndex={0}
            aria-label="Client Reviews Row 2"
          >
            <div className="nlh-rev-marquee-fade-left" aria-hidden="true" />
            <div className="nlh-rev-marquee-fade-right" aria-hidden="true" />
            <div className="nlh-rev-marquee-track is-ltr">
              {rowTwoBase.map(({ item, platform }) => (
                <div
                  key={`r2-a-${platform}-${item.id}`}
                  className="nlh-rev-marquee-slide"
                >
                  <ReviewCard item={item} platform={platform} />
                </div>
              ))}
              {rowTwoBase.map(({ item, platform }) => (
                <div
                  key={`r2-b-${platform}-${item.id}`}
                  className="nlh-rev-marquee-slide"
                  aria-hidden="true"
                >
                  <ReviewCard item={item} platform={platform} />
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Display 4 & 5 star reviews in a clean 3-column soft grid
    const allItems = ttItems.map((x) => x.item);
    const shown = allItems.slice(0, visibleCount);

    return (
      <div className="nlh-ti-container is-thumbtack">
        <div className="nlh-ti-summary-bar">
          <div className="nlh-ti-brand">
            <span className="nlh-tt-pill is-lg">T</span>
            <div>
              <strong>Next Level Handyman LLC</strong>
              <div className="nlh-ti-sub">
                <StarRow rating={5} color="#009fd9" />
                <span>Verified Thumbtack Pros • Bradley, IL</span>
              </div>
            </div>
          </div>
        </div>

        <div className="nlh-reviews-grid cols-3">
          {shown.map((item) => (
            <ReviewCard key={item.id} item={item} platform="thumbtack" />
          ))}
        </div>

        {visibleCount < allItems.length && (
          <div className="nlh-ti-loadmore-wrap">
            <button
              type="button"
              className="nlh-ti-loadmore-btn"
              onClick={() => setVisibleCount((c) => c + 6)}
            >
              Load more
            </button>
          </div>
        )}
      </div>
    );
  }

  // Google Reviews
  const googleItems = siteData.reviews.google.items as ReviewItem[];
  return (
    <div className="nlh-ti-container is-google">
      <div className="nlh-google-layout">
        <div className="nlh-google-summary">
          <div className="nlh-google-title">EXCELLENT</div>
          <StarRow rating={5} color="#f6bb06" />
          <div className="nlh-google-count">
            Based on verified <strong>Google</strong> reviews
          </div>
          <div className="nlh-google-wordmark" aria-label="Google">
            <span style={{ color: "#4285F4" }}>G</span>
            <span style={{ color: "#EA4335" }}>o</span>
            <span style={{ color: "#FBBC05" }}>o</span>
            <span style={{ color: "#4285F4" }}>g</span>
            <span style={{ color: "#34A853" }}>l</span>
            <span style={{ color: "#EA4335" }}>e</span>
          </div>
        </div>

        <div className="nlh-reviews-grid cols-google">
          {googleItems.map((item) => (
            <ReviewCard key={item.id} item={item} platform="google" />
          ))}
        </div>
      </div>
    </div>
  );
}
