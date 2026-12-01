import React from "react";
import Link from "next/link";

interface ServiceItem {
  containerId: string;
  imgWidgetId: string;
  headingWidgetId: string;
  img: string;
  title: string;
  href: string;
}

const ROW_ONE_SERVICES: ServiceItem[] = [
  {
    containerId: "119b539",
    imgWidgetId: "b3234e2",
    headingWidgetId: "fc190cb",
    img: "/images/service1-1.png",
    title: "Handyman",
    href: "/handyman/",
  },
  {
    containerId: "0e41308",
    imgWidgetId: "9235b2c",
    headingWidgetId: "37030f5",
    img: "/images/service2-1.png",
    title: "General Contractor",
    href: "/general-contractor/",
  },
  {
    containerId: "ad06ba1",
    imgWidgetId: "e7a922f",
    headingWidgetId: "c46a371",
    img: "/images/service3-1.png",
    title: "Drywall Contractors",
    href: "/drywall-contractors/",
  },
];

const ROW_TWO_SERVICES: ServiceItem[] = [
  {
    containerId: "5c799a3",
    imgWidgetId: "374405d",
    headingWidgetId: "db6f096",
    img: "/images/service4.png",
    title: "Bathroom Remodel",
    href: "/bathroom-remodel/",
  },
  {
    containerId: "4819f34",
    imgWidgetId: "36dcc74",
    headingWidgetId: "b19bf59",
    img: "/images/service5.png",
    title: "Window Installation",
    href: "/window-installation/",
  },
  {
    containerId: "2965535",
    imgWidgetId: "760071d",
    headingWidgetId: "b437f1d",
    img: "/images/service6.png",
    title: "Kitchen Remodel",
    href: "/kitchen-remodel/",
  },
  {
    containerId: "3c23b7f",
    imgWidgetId: "0c4a950",
    headingWidgetId: "917d594",
    img: "/images/service7.png",
    title: "Floor Installation",
    href: "/floor-installation/",
  },
];

function ServiceCard({
  containerId,
  imgWidgetId,
  headingWidgetId,
  img,
  title,
  href,
  isAriaHidden,
}: ServiceItem & { isAriaHidden?: boolean }) {
  return (
    <Link
      href={href}
      className={`elementor-element elementor-element-${containerId} e-con-full e-flex e-con e-child nlh-service-card`}
      data-id={containerId}
      data-element_type="container"
      aria-label={`View ${title} service details`}
      tabIndex={isAriaHidden ? -1 : undefined}
      aria-hidden={isAriaHidden ? "true" : undefined}
    >
      <div
        className={`elementor-element elementor-element-${imgWidgetId} elementor-widget elementor-widget-image nlh-service-card-media`}
        data-id={imgWidgetId}
        data-element_type="widget"
        data-widget_type="image.default"
      >
        <div className="elementor-widget-container nlh-service-card-img-wrap">
          <img
            src={img}
            alt={isAriaHidden ? "" : title}
            loading="lazy"
            className="nlh-service-card-img"
          />
          <div className="nlh-service-card-overlay" aria-hidden="true" />
        </div>
      </div>

      <div
        className={`elementor-element elementor-element-${headingWidgetId} elementor-widget elementor-widget-heading nlh-service-card-heading-widget`}
        data-id={headingWidgetId}
        data-element_type="widget"
        data-widget_type="heading.default"
      >
        <div className="elementor-widget-container nlh-service-card-footer">
          <h3 className="elementor-heading-title elementor-size-default nlh-service-card-title">
            <span>{title}</span>
          </h3>
          <span className="nlh-service-card-arrow" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </div>
      </div>
      <div className="nlh-service-card-bottom-line" aria-hidden="true" />
    </Link>
  );
}

export default function ServicesSection() {
  return (
    <section
      className="elementor-element elementor-element-b7c137b e-con-boxed e-flex e-con e-parent nlh-services-section"
      data-id="b7c137b"
      data-element_type="container"
      aria-label="Core Services"
    >
      <div className="e-con-inner nlh-services-inner">
        <div
          className="elementor-element elementor-element-5680610 e-con-full e-flex e-con e-child nlh-services-container"
          data-id="5680610"
          data-element_type="container"
        >
          {/* Row 1: Intro Column + 3 Service Cards */}
          <div
            className="elementor-element elementor-element-5fd5c14 e-con-full e-flex e-con e-child nlh-services-row-one"
            data-id="5fd5c14"
            data-element_type="container"
          >
            {/* Left Intro Box */}
            <div
              className="elementor-element elementor-element-2f718e4 e-con-full e-flex e-con e-child nlh-services-intro"
              data-id="2f718e4"
              data-element_type="container"
            >
              <div
                className="elementor-element elementor-element-0eb876f elementor-widget elementor-widget-button"
                data-id="0eb876f"
                data-element_type="widget"
                data-widget_type="button.default"
              >
                <div className="elementor-widget-container">
                  <div className="nlh-services-badge">
                    <span className="nlh-services-badge-dot" aria-hidden="true" />
                    <span>Our Core Services</span>
                  </div>
                </div>
              </div>

              <div
                className="elementor-element elementor-element-098fd85 elementor-widget elementor-widget-heading"
                data-id="098fd85"
                data-element_type="widget"
                data-widget_type="heading.default"
              >
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default nlh-services-title">
                    Complete Home Improvement &amp;{" "}
                    <span className="nlh-services-title-accent">
                      Handyman Services
                    </span>
                  </h2>
                </div>
              </div>

              <div
                className="elementor-element elementor-element-6cde6ad elementor-widget elementor-widget-text-editor"
                data-id="6cde6ad"
                data-element_type="widget"
                data-widget_type="text-editor.default"
              >
                <div className="elementor-widget-container">
                  <p className="nlh-services-desc">
                    At <strong>The Next Level Handyman LLC</strong>, we offer a full
                    range of home improvement solutions designed to enhance your space
                    and simplify repairs. Whether you’re dreaming of a kitchen
                    upgrade, a bathroom makeover, or need trusted Handyman
                    Services in Bradley, we’re here to help with honest pricing
                    and dependable service.
                  </p>
                </div>
              </div>

              <div
                className="elementor-element elementor-element-b5cf37a elementor-widget elementor-widget-button"
                data-id="b5cf37a"
                data-element_type="widget"
                data-widget_type="button.default"
              >
                <div className="elementor-widget-container">
                  <Link
                    href="/services/"
                    className="elementor-button elementor-button-link elementor-size-sm nlh-services-btn"
                  >
                    <span className="elementor-button-content-wrapper">
                      <span className="elementor-button-text">
                        View All Services
                      </span>
                      <span className="elementor-button-icon" aria-hidden="true">
                        <svg viewBox="0 0 20 20" fill="currentColor">
                          <path
                            fillRule="evenodd"
                            d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* 3 Service Cards in Row 1 */}
            {ROW_ONE_SERVICES.map((svc) => (
              <ServiceCard key={svc.containerId} {...svc} />
            ))}
          </div>

          {/* Row 2: Infinite Scrolling Marquee of Service Cards */}
          <div
            className="elementor-element elementor-element-860e9f4 e-con-full e-flex e-con e-child nlh-services-row-two"
            data-id="860e9f4"
            data-element_type="container"
          >
            <div
              className="nlh-services-marquee-viewport"
              tabIndex={0}
              aria-label="Additional Home Improvement Services Carousel"
            >
              <div className="nlh-services-marquee-track">
                {/* First set of cards */}
                {[...ROW_TWO_SERVICES, ...ROW_TWO_SERVICES].map((svc, idx) => (
                  <ServiceCard
                    key={`set1-${svc.containerId}-${idx}`}
                    {...svc}
                  />
                ))}

                {/* Duplicated set for seamless infinite loop */}
                {[...ROW_TWO_SERVICES, ...ROW_TWO_SERVICES].map((svc, idx) => (
                  <ServiceCard
                    key={`set2-${svc.containerId}-${idx}`}
                    {...svc}
                    isAriaHidden={true}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
