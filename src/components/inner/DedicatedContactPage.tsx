import React from "react";
import Link from "next/link";
import ContactEstimateForm from "@/components/ContactEstimateForm";
import PageHeader from "./PageHeader";
import { extractPageContent, PageContentNode } from "./extractPageContent";

const CONTACT_INFO_CARDS = [
  {
    title: "Call or Text Ken",
    lines: ["(815) 401-2059", "Direct Owner Line"],
    href: "tel:(815) 401-2059",
    highlight: true,
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    title: "Email Estimates",
    lines: ["thenextlevelhandymanllc@gmail.com"],
    href: "mailto:thenextlevelhandymanllc@gmail.com",
    highlight: false,
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    title: "Office Hub",
    lines: ["349 S Fulton Ave", "Bradley, IL 60915-2319"],
    highlight: false,
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: "Working Hours",
    lines: ["Mon–Sat: 8:00 AM – 4:00 PM", "Sun: Closed"],
    highlight: false,
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

export default function DedicatedContactPage({
  slug,
  pageTitle,
  elements,
}: {
  slug: string;
  pageTitle: string;
  elements: PageContentNode[];
}) {
  const data = extractPageContent(elements, pageTitle);
  const isEstimate = slug === "free-estimate";
  const introBlock = data.blocks[0];

  // Ensure every form field displays a clean label on dedicated contact/estimate pages
  const enrichedFields = data.formFields.map((f) => ({
    ...f,
    field_label:
      f.field_label ||
      (f.field_type === "select" ? "Select Service" : f.placeholder) ||
      f.custom_id,
  }));

  return (
    <div className="nlh-elec-page nlh-dp-page">
      <PageHeader
        eyebrow={
          isEstimate
            ? "Free On-Site Estimate • No Hidden Fees"
            : "The Next Level Handyman LLC • Bradley, IL"
        }
        title={pageTitle}
        subtitle={
          isEstimate
            ? "Tell us about your project and owner Ken Farris will follow up promptly with a transparent, no-obligation written quote."
            : "Have a home repair, remodel, or general contracting project in mind? Reach out today—proudly serving Bradley, Bourbonnais, and Kankakee."
        }
        breadcrumbs={[{ label: "Home", href: "/" }, { label: pageTitle }]}
      />

      {/* Quick Action Midnight Navy Banner */}
      <section className="nlh-dp-notice-band">
        <div className="nlh-dp-container">
          <div className="nlh-dp-notice-bar">
            <div className="nlh-dp-notice-left">
              <span className="nlh-dp-notice-icon" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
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
              <div>
                <p className="nlh-dp-notice-title">
                  {isEstimate
                    ? "Prefer to talk directly about your project?"
                    : "Looking for a detailed on-site project quote?"}
                </p>
                <p className="nlh-dp-notice-sub">
                  {isEstimate
                    ? "Call Ken directly Monday through Saturday, 8am–4pm, for fast scheduling across the 20-mile Bradley service area."
                    : "Use our Free Estimate form or call us directly for fast on-site scheduling backed by 30 years of trusted expertise."}
                </p>
              </div>
            </div>

            {isEstimate ? (
              <a href="tel:(815) 401-2059" className="nlh-dp-btn-primary">
                <span>Call (815) 401-2059</span>
              </a>
            ) : (
              <Link href="/free-estimate/" className="nlh-dp-btn-primary">
                <span>Request Free Estimate</span>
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
            )}
          </div>
        </div>
      </section>

      {/* Main Split Form + Map & Direct Info Grid */}
      <section className="nlh-dp-section is-slate is-dotted">
        <div className="nlh-dp-container">
          <div className="nlh-dp-header-center">
            <div className="nlh-dp-badge">
              <span className="nlh-dp-badge-dot" aria-hidden="true" />
              <span>{isEstimate ? "Free Estimate Request" : "Get In Touch"}</span>
            </div>
            <h2 className="nlh-dp-h2">
              {introBlock?.heading ||
                (isEstimate
                  ? "Tell Us About Your Project for a Fast, Free Quote"
                  : "Get In Touch with Ken Farris")}
            </h2>
            <div className="nlh-dp-bars is-center" aria-hidden="true">
              <span className="nlh-dp-bar-primary" />
              <span className="nlh-dp-bar-secondary" />
            </div>
            {introBlock?.html && (
              <div
                className="nlh-dp-prose is-center"
                dangerouslySetInnerHTML={{ __html: introBlock.html }}
              />
            )}
          </div>

          <div className="nlh-dp-contact-grid">
            {/* Left 7-Col: Pure White Elevated Form Surface */}
            <div className="nlh-dp-form-card">
              <div className="nlh-dp-form-head">
                <div>
                  <h3 className="nlh-dp-form-title">
                    {isEstimate
                      ? "Project Estimate Details"
                      : "Send Us a Message"}
                  </h3>
                  <p className="nlh-dp-form-sub">
                    We respond promptly within one business day — zero hidden
                    fees or pressure.
                  </p>
                </div>
                <span className="nlh-dp-free-tag">100% Free Quote</span>
              </div>

              <div className="nlh-con2-form-wrap">
                <ContactEstimateForm
                  formName={isEstimate ? "Free Estimate Form" : "Contact Us Form"}
                  fields={enrichedFields}
                  buttonText={data.formButtonText || "Send Message"}
                  buttonAlign="stretch"
                  buttonSize="md"
                  successMessage="Thank you! Your message has been received. Ken will get back to you shortly."
                  errorMessage="Something went wrong. Please try again or call (815) 401-2059."
                  requiredMessage="This field is required."
                />
              </div>

              <div className="nlh-con2-form-footnote">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>
                  Licensed, Bonded &amp; Insured • BBB Accredited A+ • Your
                  details stay strictly private.
                </span>
              </div>
            </div>

            {/* Right 5-Col: Framed Interactive Map + 2x2 Contact Info Cards */}
            <div className="nlh-dp-contact-right">
              <div className="nlh-dp-map-frame">
                <div className="nlh-dp-map-chip">
                  <span className="nlh-dp-live-dot" aria-hidden="true" />
                  <span>Serving Bradley &amp; 20-Mile Radius</span>
                </div>
                <iframe
                  title="The Next Level Handyman LLC - Bradley, IL"
                  src="https://maps.google.com/maps?q=349%20S%20Fulton%20Ave%20Bradley%2C%20IL%2060915-2319&t=m&z=14&output=embed&iwloc=near"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="nlh-dp-map-iframe"
                />
                <div className="nlh-dp-map-glass">
                  <div>
                    <div className="nlh-dp-map-hub-title">
                      The Next Level Handyman LLC
                    </div>
                    <div className="nlh-dp-map-hub-addr">
                      349 S Fulton Ave, Bradley, IL 60915
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=349+S+Fulton+Ave+Bradley+IL+60915"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nlh-dp-map-dir-btn"
                  >
                    Directions ↗
                  </a>
                </div>
              </div>

              <div className="nlh-dp-info-grid">
                {CONTACT_INFO_CARDS.map((card) => (
                  <div
                    key={card.title}
                    className={`nlh-dp-info-tile${
                      card.highlight ? " is-highlight" : ""
                    }`}
                  >
                    <span className="nlh-dp-info-icon" aria-hidden="true">
                      {card.icon}
                    </span>
                    <h3 className="nlh-dp-info-title">{card.title}</h3>
                    {card.lines.map((line) =>
                      card.href ? (
                        <a
                          key={line}
                          href={card.href}
                          className="nlh-dp-info-line is-link"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="nlh-dp-info-line">
                          {line}
                        </p>
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
