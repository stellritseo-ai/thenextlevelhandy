import React from "react";
import Link from "next/link";

const WELCOME_HIGHLIGHTS = [
  {
    id: "remodel",
    containerId: "bc7dce4",
    imgWidgetId: "64d0df9",
    headingWidgetId: "810e0f1",
    img: "/images/1.png",
    title: "Remodel Contractors",
    width: 54,
    height: 50,
  },
  {
    id: "basement",
    containerId: "541952d",
    imgWidgetId: "e017725",
    headingWidgetId: "dae4a2d",
    img: "/images/2.png",
    title: "Basement Remodeling",
    width: 55,
    height: 50,
  },
  {
    id: "door",
    containerId: "61393c0",
    imgWidgetId: "9bdfe88",
    headingWidgetId: "a057b6b",
    img: "/images/3.png",
    title: "Door Installation",
    width: 50,
    height: 50,
  },
  {
    id: "appliance",
    containerId: "b5fa2a1",
    imgWidgetId: "c32bfcd",
    headingWidgetId: "e35fb52",
    img: "/images/4.png",
    title: "Appliance Installation",
    width: 51,
    height: 51,
  },
  {
    id: "tile",
    containerId: "1d70031",
    imgWidgetId: "22c0169",
    headingWidgetId: "50f800d",
    img: "/images/5.png",
    title: "Tile Installation",
    width: 81,
    height: 51,
  },
  {
    id: "windows",
    containerId: "f16dd99",
    imgWidgetId: "71074fd",
    headingWidgetId: "e33d3ac",
    img: "/images/6.png",
    title: "Replacement Windows",
    width: 52,
    height: 51,
  },
  {
    id: "drywall",
    containerId: "b102c65",
    imgWidgetId: "0e3b8f8",
    headingWidgetId: "f4aeea9",
    img: "/images/7.png",
    title: "Drywall Repair",
    titleHtml: "Drywall<br />Repair",
    width: 53,
    height: 51,
  },
  {
    id: "porches",
    containerId: "099fc8f",
    imgWidgetId: "893b1c0",
    headingWidgetId: "75fa9de",
    img: "/images/8.png",
    title: "Porches Service",
    width: 54,
    height: 51,
  },
];

export default function WelcomeSection() {
  return (
    <section
      className="elementor-element elementor-element-653af6f e-con-full e-flex e-con e-parent nlh-welcome-section"
      data-id="653af6f"
      data-element_type="container"
      aria-label="Welcome"
    >
      <div
        className="elementor-element elementor-element-7fa8e2a e-con-full e-flex e-con e-child"
        data-id="7fa8e2a"
        data-element_type="container"
      >
        <div
          className="elementor-element elementor-element-e09c374 e-con-full e-flex e-con e-child"
          data-id="e09c374"
          data-element_type="container"
        >
          {/* Intro Text + Image Row */}
          <div
            className="elementor-element elementor-element-d4c206a e-con-full e-flex e-con e-child"
            data-id="d4c206a"
            data-element_type="container"
          >
            {/* Left Content Column */}
            <div
              className="elementor-element elementor-element-decae5d e-con-full e-flex e-con e-child nlh-welcome-left"
              data-id="decae5d"
              data-element_type="container"
            >
              {/* Trust Badge Eyebrow */}
              <div className="nlh-welcome-badge">
                <span className="nlh-welcome-badge-icon" aria-hidden="true">★</span>
                <span>Licensed, Insured &amp; BBB Accredited Handyman</span>
              </div>

              {/* Main Headline */}
              <h2 className="nlh-welcome-title">
                Elevate Your Space with{" "}
                <span className="nlh-welcome-title-accent">
                  30 Years of Expertise
                </span>
              </h2>

              {/* Lead Paragraph */}
              <p className="nlh-welcome-desc">
                Welcome to <strong>The Next Level Handyman LLC</strong>, where
                three decades of master craftsmanship meet unwavering reliability.
                Owner Ken Farris brings 30 years of hands-on experience to every
                project, big or small. We are your trusted local solution for
                home repairs, renovations, and property improvements—dedicated to
                quality craftsmanship and your complete satisfaction. Serving a
                20-mile radius from Bradley.
              </p>

              {/* Value Checklist */}
              <ul className="nlh-welcome-features" role="list">
                <li>
                  <svg
                    className="nlh-check-icon"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Owner Ken Farris on Every Job Site</span>
                </li>
                <li>
                  <svg
                    className="nlh-check-icon"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Serving Bradley, Bourbonnais, Kankakee &amp; Beyond</span>
                </li>
                <li>
                  <svg
                    className="nlh-check-icon"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>100% Satisfaction Guarantee on Workmanship</span>
                </li>
              </ul>

              {/* Dual Action Buttons */}
              <div className="nlh-welcome-actions">
                <Link
                  href="/free-estimate/"
                  className="nlh-welcome-btn-primary"
                >
                  <span>Get Your Free Estimate Today</span>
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

                <a
                  href="tel:(815) 401-2059"
                  className="nlh-welcome-btn-secondary"
                  aria-label="Call Ken Direct at (815) 401-2059"
                >
                  <span className="nlh-welcome-phone-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
                    </svg>
                  </span>
                  <div className="nlh-welcome-phone-text">
                    <span className="nlh-welcome-phone-label">Call Ken Direct</span>
                    <span className="nlh-welcome-phone-val">(815) 401-2059</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Image Column with Floating Trust Badge */}
            <div
              className="elementor-element elementor-element-60f653b e-con-full e-flex e-con e-child nlh-welcome-right"
              data-id="60f653b"
              data-element_type="container"
            >
              <div className="nlh-welcome-img-card">
                <img
                  src="/images/about-img.png"
                  alt="The Next Level Handyman LLC master craftsman Ken Farris"
                  width={370}
                  height={404}
                  loading="lazy"
                  className="nlh-welcome-photo"
                />
                <div className="nlh-welcome-floating-badge">
                  <div className="nlh-floating-badge-icon" aria-hidden="true">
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
                      <circle cx="12" cy="8" r="7" />
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                    </svg>
                  </div>
                  <div className="nlh-floating-badge-text">
                    <span className="nlh-badge-title">30+ Years</span>
                    <span className="nlh-badge-sub">Master Craftsman</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 8 Specialty Icon Cards Strip - Infinite Scroll Right to Left */}
          <div
            className="elementor-element elementor-element-8250cbc e-con-full e-flex e-con e-child nlh-welcome-marquee-wrapper"
            data-id="8250cbc"
            data-element_type="container"
          >
            <div
              className="nlh-marquee-viewport"
              tabIndex={0}
              aria-label="Specialty Services Carousel"
            >
              <div className="nlh-marquee-track">
                {/* First Set of Items */}
                {WELCOME_HIGHLIGHTS.map((card) => (
                  <div
                    key={`first-${card.id}`}
                    className={`elementor-element elementor-element-${card.containerId} e-con-full e-flex e-con e-child nlh-marquee-card`}
                    data-id={card.containerId}
                    data-element_type="container"
                  >
                    <div
                      className={`elementor-element elementor-element-${card.imgWidgetId} elementor-widget elementor-widget-image`}
                      data-id={card.imgWidgetId}
                      data-element_type="widget"
                      data-widget_type="image.default"
                    >
                      <div className="elementor-widget-container">
                        <img
                          src={card.img}
                          alt={card.title}
                          width={card.width}
                          height={card.height}
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div
                      className={`elementor-element elementor-element-${card.headingWidgetId} elementor-widget elementor-widget-heading`}
                      data-id={card.headingWidgetId}
                      data-element_type="widget"
                      data-widget_type="heading.default"
                    >
                      <div className="elementor-widget-container">
                        <h3 className="elementor-heading-title elementor-size-default">
                          {card.titleHtml ? (
                            <span
                              dangerouslySetInnerHTML={{
                                __html: card.titleHtml,
                              }}
                            />
                          ) : (
                            card.title
                          )}
                        </h3>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Duplicated Set for Seamless Infinite Loop */}
                {WELCOME_HIGHLIGHTS.map((card) => (
                  <div
                    key={`second-${card.id}`}
                    className={`elementor-element elementor-element-${card.containerId} e-con-full e-flex e-con e-child nlh-marquee-card`}
                    data-id={card.containerId}
                    data-element_type="container"
                    aria-hidden="true"
                  >
                    <div
                      className={`elementor-element elementor-element-${card.imgWidgetId} elementor-widget elementor-widget-image`}
                      data-id={card.imgWidgetId}
                      data-element_type="widget"
                      data-widget_type="image.default"
                    >
                      <div className="elementor-widget-container">
                        <img
                          src={card.img}
                          alt=""
                          width={card.width}
                          height={card.height}
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div
                      className={`elementor-element elementor-element-${card.headingWidgetId} elementor-widget elementor-widget-heading`}
                      data-id={card.headingWidgetId}
                      data-element_type="widget"
                      data-widget_type="heading.default"
                    >
                      <div className="elementor-widget-container">
                        <span className="elementor-heading-title elementor-size-default">
                          {card.titleHtml ? (
                            <span
                              dangerouslySetInnerHTML={{
                                __html: card.titleHtml,
                              }}
                            />
                          ) : (
                            card.title
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
