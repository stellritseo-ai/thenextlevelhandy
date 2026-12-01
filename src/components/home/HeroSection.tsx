"use client";

import React, { useState } from "react";
import Link from "next/link";
import HeroSlideshow, { SlideItem } from "@/components/HeroSlideshow";

const HERO_SLIDES: SlideItem[] = [
  {
    id: 123,
    url: "/images/Banner1.png",
    alt: "The Next Level Handyman - Custom Carpentry & Master Woodworking",
    caption: "Custom Carpentry & Home Repairs",
  },
  {
    id: 124,
    url: "/images/banner2.png",
    alt: "The Next Level Handyman - Premium Kitchen & Bathroom Renovations",
    caption: "Kitchen & Bath Renovations",
  },
  {
    id: 125,
    url: "/images/banner3.png",
    alt: "The Next Level Handyman - Professional Flooring & General Contracting",
    caption: "Flooring & General Contracting",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section
      className="elementor-element elementor-element-d8f5a39 nlh-hero-section"
      data-id="d8f5a39"
      data-element_type="container"
      aria-label="The Next Level Handyman Hero"
    >
      {/* 1. Full-Width 100% Background Slideshow */}
      <HeroSlideshow
        slides={HERO_SLIDES}
        activeIndex={activeSlide}
        onSlideChange={setActiveSlide}
      />

      {/* 2. Layered Overlays for Contrast & Depth */}
      <div className="nlh-hero-overlay-dark" aria-hidden="true" />
      <div className="nlh-hero-overlay-vignette" aria-hidden="true" />

      {/* 3. Main Hero Inner Content Grid */}
      <div className="nlh-hero-inner">
        {/* Left Column: Headline, Trust Pill, CTA Buttons, Trust Chips */}
        <div className="nlh-hero-content">
          <div className="nlh-hero-badge">
            <span className="nlh-hero-badge-star" aria-hidden="true">★</span>
            <span>Licensed, Insured &amp; BBB Accredited (A+)</span>
          </div>

          <h1 className="nlh-hero-title">
            <span className="nlh-hero-brand-line">The Next Level Handyman LLC</span>
            <span className="nlh-hero-title-accent">30 Years of Trust.</span>{" "}
            <span className="nlh-hero-highlight">One Call for Everything.</span>
          </h1>

          <p className="nlh-hero-desc">
            Owner Ken Farris brings three decades of expert craftsmanship to
            every project—big or small. Serving Bradley, Bourbonnais,
            Kankakee, and surrounding communities with unmatched reliability.
          </p>

          <div className="nlh-hero-actions">
            <Link href="/free-estimate/" className="nlh-hero-btn-primary">
              <span>Get My Free Estimate</span>
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            <a href="tel:(815) 401-2059" className="nlh-hero-btn-secondary">
              <span className="nlh-phone-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
                </svg>
              </span>
              <div className="nlh-phone-text">
                <span className="nlh-phone-label">Book Service Direct</span>
                <span className="nlh-phone-val">(815) 401-2059</span>
              </div>
            </a>
          </div>

          <div className="nlh-hero-trust-chips">
            <div className="nlh-hero-chip">
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Fully Licensed &amp; Insured</span>
            </div>

            <div className="nlh-hero-chip">
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>BBB Accredited (A+)</span>
            </div>

            <div className="nlh-hero-chip">
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>30+ Years Experience</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Interactive Slide Selectors */}
      <div className="nlh-hero-slide-nav" aria-label="Hero Slide Controls">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            className={`nlh-hero-slide-dot${idx === activeSlide ? " is-active" : ""}`}
            onClick={() => setActiveSlide(idx)}
            aria-label={`Switch to slide ${idx + 1}: ${slide.caption}`}
            aria-current={idx === activeSlide ? "true" : undefined}
          />
        ))}
      </div>

      {/* 5. Bottom Credibility & Stats Ribbon */}
      <div className="nlh-hero-stats-strip">
        <div className="nlh-hero-stats-inner">
          <div className="nlh-hero-stat-item">
            <span className="nlh-hero-stat-num">30+</span>
            <div className="nlh-hero-stat-text">
              <span className="nlh-hero-stat-title">Years of Experience</span>
              <span className="nlh-hero-stat-sub">Master Craftsmanship Since 1994</span>
            </div>
          </div>

          <div className="nlh-hero-stat-item">
            <span className="nlh-hero-stat-num">100%</span>
            <div className="nlh-hero-stat-text">
              <span className="nlh-hero-stat-title">Licensed &amp; Insured</span>
              <span className="nlh-hero-stat-sub">Full Liability &amp; Property Protection</span>
            </div>
          </div>

          <div className="nlh-hero-stat-item">
            <span className="nlh-hero-stat-num">A+</span>
            <div className="nlh-hero-stat-text">
              <span className="nlh-hero-stat-title">BBB Accredited</span>
              <span className="nlh-hero-stat-sub">Verified Trust &amp; Ethics</span>
            </div>
          </div>

          <div className="nlh-hero-stat-item">
            <span className="nlh-hero-stat-num">5.0★</span>
            <div className="nlh-hero-stat-text">
              <span className="nlh-hero-stat-title">Client Satisfaction</span>
              <span className="nlh-hero-stat-sub">Top Rated Across Kankakee County</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
