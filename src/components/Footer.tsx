"use client";

import React from "react";
import Link from "next/link";

const QUICK_LINKS = [
  { text: "Home", href: "/" },
  { text: "About Us", href: "/about-us/" },
  { text: "Services", href: "/services/" },
  { text: "Our Works", href: "/our-works/" },
  { text: "Reviews", href: "/reviews/" },
  { text: "Free Estimate", href: "/free-estimate/" },
  { text: "Contact Us", href: "/contact-us/" },
];

const SERVICE_LINKS = [
  { text: "Handyman", href: "/handyman/" },
  { text: "General Contractor", href: "/general-contractor/" },
  { text: "Drywall Contractors", href: "/drywall-contractors/" },
  { text: "Bathroom Remodel", href: "/bathroom-remodel/" },
  { text: "Window Installation", href: "/window-installation/" },
  { text: "Kitchen Remodel", href: "/kitchen-remodel/" },
  { text: "Floor Installation", href: "/floor-installation/" },
];

const KEYWORD_TAGS = [
  {
    text: "handyman near me Bradley IL",
    href: "/2026/03/30/handyman-near-me-bradley-il/",
  },
  { text: "general contractor Kankakee" },
  { text: "bathroom remodel Bourbonnais" },
  { text: "licensed handyman Illinois" },
  { text: "kitchen remodeling contractor near me" },
  { text: "drywall repair Bradley" },
  { text: "BBB accredited handyman" },
  { text: "30 years experience handyman" },
];

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/TheNextLevelHandymanLLC/",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Thumbtack",
    href: "https://www.thumbtack.com/il/bradley/handyman/next-level-handyman-llc/service/452984072054259724",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
      </svg>
    ),
  },
  {
    label: "Google Maps",
    href: "https://www.google.com/maps/place/The+Next+Level+Handyman+LLC/data=!4m2!3m1!1s0x0:0xe058416277ae1f89",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="nlh-efoot">
      {/* Subtle Grid Pattern + Ambient Glow Blobs matching electrical/Footer.tsx */}
      <div className="nlh-efoot-grid-bg" aria-hidden="true" />
      <div className="nlh-efoot-blob-1" aria-hidden="true" />
      <div className="nlh-efoot-blob-2" aria-hidden="true" />

      <div className="nlh-efoot-container">
        {/* 12-Column Asymmetric Grid matching electrical/Footer.tsx */}
        <div className="nlh-efoot-main-grid">
          {/* Col 1 (Span 4): Brand Logo, Description, Socials & Trust Badges */}
          <div className="nlh-efoot-brand-col">
            <Link href="/" className="nlh-efoot-brand-link">
              <img
                src="/images/cropped-logo-4.png"
                alt="The Next Level Handyman LLC Logo"
                className="nlh-efoot-logo"
              />
              <div className="nlh-efoot-brand-meta">
                <span className="nlh-efoot-brand-name">
                  The Next Level Handyman LLC
                </span>
                <span className="nlh-efoot-brand-sub">
                  Bradley, IL • 30+ Years Experience
                </span>
              </div>
            </Link>

            <p className="nlh-efoot-desc">
              The Next Level Handyman LLC provides trusted handyman and general
              contracting services. Services include handyman, general
              contractor, remodeling, bathroom, kitchen &amp; basement
              remodeling, window &amp; door installation &amp; repair, porch
              repair, and lighting.
            </p>

            {/* Social Icons Row */}
            <div className="nlh-efoot-socials">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="nlh-efoot-social-btn"
                >
                  {s.icon}
                </a>
              ))}
            </div>

            {/* Emerald-Dot Trust Badges matching electrical/Footer.tsx */}
            <div className="nlh-efoot-badges">
              <div className="nlh-efoot-badge">
                <span className="nlh-efoot-dot-green" aria-hidden="true" />
                <span>Licensed, Bonded &amp; Insured</span>
              </div>
              <div className="nlh-efoot-badge">
                <span className="nlh-efoot-dot-green" aria-hidden="true" />
                <span>30+ Years Master Craftsmanship</span>
              </div>
              <div className="nlh-efoot-badge">
                <span className="nlh-efoot-dot-green" aria-hidden="true" />
                <span>BBB Accredited • A+ Rated</span>
              </div>
            </div>
          </div>

          {/* Col 2 (Span 2): Quick Links */}
          <div className="nlh-efoot-links-col">
            <div className="nlh-efoot-col-heading">Quick Links</div>
            <ul className="nlh-efoot-links-list">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="nlh-efoot-link">
                    {item.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 (Span 2): Our Services */}
          <div className="nlh-efoot-links-col">
            <div className="nlh-efoot-col-heading">Our Services</div>
            <ul className="nlh-efoot-links-list">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="nlh-efoot-link">
                    {item.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 (Span 4): Sub-split Contact Us + Service Hours Card */}
          <div className="nlh-efoot-contact-hours-col">
            {/* Contact Us */}
            <div>
              <div className="nlh-efoot-col-heading">Contact Us</div>
              <ul className="nlh-efoot-contact-list">
                <li>
                  <a href="tel:(815) 401-2059" className="nlh-efoot-contact-row">
                    <div className="nlh-efoot-contact-icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div className="nlh-efoot-contact-text">
                      <span className="nlh-efoot-contact-label">Phone</span>
                      <span className="nlh-efoot-contact-val">(815) 401-2059</span>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href="mailto:thenextlevelhandymanllc@gmail.com"
                    className="nlh-efoot-contact-row"
                  >
                    <div className="nlh-efoot-contact-icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div className="nlh-efoot-contact-text">
                      <span className="nlh-efoot-contact-label">Email</span>
                      <span className="nlh-efoot-contact-val nlh-efoot-break">
                        thenextlevelhandymanllc@gmail.com
                      </span>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href="https://maps.google.com/?q=349+S+Fulton+Ave+Bradley+IL+60915"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nlh-efoot-contact-row"
                  >
                    <div className="nlh-efoot-contact-icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div className="nlh-efoot-contact-text">
                      <span className="nlh-efoot-contact-label">Office</span>
                      <span className="nlh-efoot-contact-val">
                        349 S Fulton Ave
                        <br />
                        Bradley, IL 60915-2319
                      </span>
                    </div>
                  </a>
                </li>
              </ul>
            </div>

            {/* Working Hours Card matching electrical/Footer.tsx */}
            <div>
              <div className="nlh-efoot-col-heading">Working Hours</div>
              <div className="nlh-efoot-hours-card">
                <div className="nlh-efoot-hours-status">
                  <span className="nlh-efoot-dot-orange-wrap" aria-hidden="true">
                    <span className="nlh-efoot-dot-orange-ping" />
                    <span className="nlh-efoot-dot-orange" />
                  </span>
                  <span>Free Estimates Active</span>
                </div>
                <p className="nlh-efoot-hours-copy">
                  Serving Bradley, Bourbonnais, Kankakee &amp; surrounding
                  communities within a 20-mile radius.
                </p>
                <div className="nlh-efoot-hours-times">
                  <span className="nlh-efoot-hours-label">Standard Hours:</span>
                  <span>Mon–Sat: 8:00 AM – 4:00 PM</span>
                  <span>Sun: Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Inline Keyword Tags Strip (Preserves all 8 original SEO keywords) */}
        <div className="nlh-efoot-tags-strip">
          <ul className="nlh-efoot-tags-list">
            {KEYWORD_TAGS.map((tag) => (
              <li key={tag.text}>
                {tag.href ? (
                  <Link href={tag.href} className="nlh-efoot-tag nlh-efoot-tag-link">
                    {tag.text}
                  </Link>
                ) : (
                  <span className="nlh-efoot-tag">{tag.text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Copyright & Back to Top Row matching electrical/Footer.tsx */}
        <div className="nlh-efoot-bottom">
          <p className="nlh-efoot-copy">
            Copyright © {currentYear} The Next Level Handyman LLC. All rights
            reserved. Design By :{" "}
            <a
              href="https://stellrit.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="nlh-efoot-designer"
            >
              STELLR IT
            </a>
          </p>

          <div className="nlh-efoot-bottom-right">
            <p className="nlh-efoot-creds">
              30+ Years Experience · Licensed, Bonded &amp; Insured · BBB Accredited
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="nlh-efoot-top-btn"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FF6B00"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
