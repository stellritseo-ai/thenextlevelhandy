import React from "react";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/inner/PageHeader";
import ProcessSection from "@/components/home/ProcessSection";
import CtaSection from "@/components/home/CtaSection";

interface ServiceCardData {
  title: string;
  href: string;
  img: string;
  badge: string;
  description: string;
  features: string[];
}

const ALL_SERVICES: ServiceCardData[] = [
  {
    title: "Handyman Services",
    href: "/handyman/",
    img: "/images/service1-1.png",
    badge: "Residential Repairs",
    description:
      "Reliable, high-precision home repairs, fixture installations, hardware replacements, and general property maintenance for every corner of your home.",
    features: [
      "Plumbing & electrical fixture updates",
      "Door, window, and cabinet adjustments",
      "Drywall patching and trim installations",
      "Fast turnaround on residential punch lists",
    ],
  },
  {
    title: "General Contractor",
    href: "/general-contractor/",
    img: "/images/service2-1.png",
    badge: "Full Project Management",
    description:
      "Comprehensive end-to-end contracting management for major additions, renovations, and structural transformations executed to strict Illinois building codes.",
    features: [
      "Turnkey residential construction management",
      "Structural framing and architectural rebuilds",
      "Code compliance, planning, and safety",
      "30 years of local subcontractor coordination",
    ],
  },
  {
    title: "Drywall Contractors",
    href: "/drywall-contractors/",
    img: "/images/service3-1.png",
    badge: "Finishing & Repair",
    description:
      "Flawless drywall hanging, precision taping, multi-coat mudding, and seamless texture matching for new rooms, ceiling damage, and wall repairs.",
    features: [
      "New drywall hanging and structural backing",
      "Seamless tape, float, and level 5 finishing",
      "Water damage restoration & hole patching",
      "Texture matching: orange peel, knockdown & smooth",
    ],
  },
  {
    title: "Bathroom Remodel",
    href: "/bathroom-remodel/",
    img: "/images/service4.png",
    badge: "Custom Baths",
    description:
      "Transform cramped or outdated bathrooms into elegant, spa-like retreats with custom walk-in showers, designer tile, double vanities, and premium fixtures.",
    features: [
      "Walk-in shower conversions & waterproofing",
      "Designer porcelain and ceramic tile installations",
      "Custom vanities, quartz tops, and backlit mirrors",
      "Ventilation, GFCI lighting, and plumbing updates",
    ],
  },
  {
    title: "Window Installation",
    href: "/window-installation/",
    img: "/images/service5.png",
    badge: "Energy Efficiency",
    description:
      "Upgrade to modern double-pane energy-efficient windows that reduce utility bills, eliminate winter drafts, enhance curb appeal, and improve home comfort.",
    features: [
      "Double-hung, casement, slider, and bay windows",
      "Airtight weatherproofing and insulating foam seals",
      "Custom interior wood trim and exterior capping",
      "Lifetime durability from top window manufacturers",
    ],
  },
  {
    title: "Kitchen Remodel",
    href: "/kitchen-remodel/",
    img: "/images/service6.png",
    badge: "Culinary Spaces",
    description:
      "Create the kitchen you've always dreamed of with custom solid wood cabinetry, durable quartz countertops, modern island layouts, and custom tile backsplashes.",
    features: [
      "Custom cabinet design, installation, and refacing",
      "Quartz, granite, and butcher block countertops",
      "Artisan subway and mosaic tile backsplashes",
      "Recessed LED pot lights and under-cabinet illumination",
    ],
  },
  {
    title: "Floor Installation",
    href: "/floor-installation/",
    img: "/images/service7.png",
    badge: "Flooring Specialists",
    description:
      "Expert installation of waterproof luxury vinyl plank (LVP), real hardwood, laminate, and stone tiles with meticulous subfloor leveling and clean transitions.",
    features: [
      "100% waterproof luxury vinyl plank (LVP)",
      "Solid and engineered hardwood installations",
      "Precision floor leveling and underlayment preparation",
      "Matching baseboards, shoe moulding, and thresholds",
    ],
  },
];

const HUB_TRUST_ITEMS = [
  {
    title: "30+ Years Experience",
    sub: "Master Craftsman Owner-Operated",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
  {
    title: "Licensed & Insured",
    sub: "Full Liability Protection",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    title: "BBB Accredited A+",
    sub: "Verified Local Reputation",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    title: "Free On-Site Estimates",
    sub: "Zero Hidden Fees or Surprises",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <polyline points="9 15 11 17 15 13" />
      </svg>
    ),
  },
];

export default function ServicesHubPage() {
  return (
    <div className="nlh-services-hub-page nlh-elec-page nlh-dp-page">
      <PageHeader
        eyebrow="Our Comprehensive Services"
        title="Professional Handyman & General Contracting"
        subtitle="Over 30 years of licensed, insured, and BBB-accredited craftsmanship proudly serving Bradley, Bourbonnais, Kankakee, and surrounding communities."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {/* Trust Highlights Strip */}
      <section className="nlh-dp-proof-strip">
        <div className="nlh-dp-container">
          <div className="nlh-dp-hub-trust-grid">
            {HUB_TRUST_ITEMS.map((item) => (
              <div key={item.title} className="nlh-dp-hub-trust-item">
                <span className="nlh-dp-hub-trust-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <div>
                  <strong className="nlh-dp-hub-trust-title">
                    {item.title}
                  </strong>
                  <span className="nlh-dp-hub-trust-sub">{item.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Catalog Grid */}
      <section className="nlh-dp-section is-slate">
        <div className="nlh-dp-container">
          <div className="nlh-dp-header-center">
            <div className="nlh-dp-badge">
              <span className="nlh-dp-badge-dot" aria-hidden="true" />
              <span>Our Core Specialties</span>
            </div>
            <h2 className="nlh-dp-h2">
              Built Right The First Time,{" "}
              <span className="nlh-dp-accent">Every Time</span>
            </h2>
            <div className="nlh-dp-bars is-center" aria-hidden="true">
              <span className="nlh-dp-bar-primary" />
              <span className="nlh-dp-bar-secondary" />
            </div>
            <p className="nlh-dp-sub-center">
              Whether you need a quick repair or a complete home remodel, Ken
              Farris and The Next Level Handyman LLC deliver uncompromising
              quality and meticulous attention to detail.
            </p>
          </div>

          <div className="nlh-dp-hub-grid">
            {ALL_SERVICES.map((s, idx) => (
              <article key={s.href} className="nlh-dp-hub-card">
                <div className="nlh-dp-hub-media">
                  <Image
                    src={s.img}
                    alt={s.title}
                    width={640}
                    height={400}
                    className="nlh-dp-hub-img"
                  />
                  <div className="nlh-dp-hub-media-grad" aria-hidden="true" />
                  <span className="nlh-dp-hub-badge">{s.badge}</span>
                  <span className="nlh-dp-hub-num">0{idx + 1}</span>
                </div>

                <div className="nlh-dp-hub-body">
                  <h3 className="nlh-dp-hub-title">
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                  <p className="nlh-dp-hub-desc">{s.description}</p>

                  <ul className="nlh-dp-hub-features" role="list">
                    {s.features.map((feat) => (
                      <li key={feat} className="nlh-dp-hub-feat">
                        <span className="nlh-dp-hub-check" aria-hidden="true">
                          <svg
                            width="11"
                            height="11"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="nlh-dp-hub-action">
                    <Link href={s.href} className="nlh-dp-hub-btn">
                      <span>View Service Details</span>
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
                  </div>
                </div>
              </article>
            ))}

            {/* 8th Card: Midnight Navy Custom Project & Free Estimate Card (balances 2-col grid) */}
            <div className="nlh-dp-hub-custom-card">
              <div className="nlh-dp-closing-grid-bg" aria-hidden="true" />
              <div className="nlh-dp-closing-glow" aria-hidden="true" />
              <div className="nlh-dp-hub-custom-inner">
                <div className="nlh-dp-dark-pill">
                  <span className="nlh-dp-live-dot" aria-hidden="true" />
                  <span>Custom Residential &amp; Commercial</span>
                </div>
                <h3 className="nlh-dp-hub-custom-title">
                  Don’t See Your Exact Project Listed?
                </h3>
                <p className="nlh-dp-hub-custom-desc">
                  From basement finishing, porch &amp; deck work, and custom
                  shelving to commercial maintenance and full multi-room
                  renovations — Ken Farris brings 30 years of hands-on mastery
                  to jobs of every size.
                </p>

                <ul className="nlh-dp-hub-custom-list" role="list">
                  <li>Free on-site walk-through &amp; written quote</li>
                  <li>Single trusted point of contact from start to finish</li>
                  <li>Serving Bradley &amp; a 20-mile Kankakee County radius</li>
                </ul>

                <div className="nlh-dp-hub-custom-actions">
                  <Link
                    href="/free-estimate/"
                    className="nlh-dp-btn-primary is-full"
                  >
                    <span>Book My Free Estimate</span>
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
                  <a
                    href="tel:(815) 401-2059"
                    className="nlh-dp-btn-glass is-full"
                  >
                    <span>Call Ken Directly: (815) 401-2059</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProcessSection />
      <CtaSection />
    </div>
  );
}
