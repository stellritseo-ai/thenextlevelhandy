import React from "react";

const PROCESS_STEPS = [
  {
    stepNumber: "01",
    containerId: "f42e62c",
    imgWidgetId: "c5f3ab7",
    headingWidgetId: "958a7fc",
    textWidgetId: "9bc44fb",
    img: "/images/process1.png",
    title: "Free Consultation & Estimate",
    description:
      "We begin with a precise assessment and provide a clear, detailed, and upfront quote—no hidden fees, no surprises.",
  },
  {
    stepNumber: "02",
    containerId: "6a54ba0",
    imgWidgetId: "ea4c8b9",
    headingWidgetId: "d867d6b",
    textWidgetId: "bbc4bf1",
    img: "/images/process2.png",
    title: "Professional Service & Communication",
    description:
      "On the day of your service, our experienced and courteous team arrives on time, fully equipped and ready to work.",
  },
  {
    stepNumber: "03",
    containerId: "7f6297e",
    imgWidgetId: "e4c3935",
    headingWidgetId: "f1b360d",
    textWidgetId: "6f7bdaf",
    img: "/images/process3.png",
    title: "Satisfaction Guaranteed",
    description:
      "We review every detail with you to ensure you’re 100% happy with our master craftsmanship before the job is done.",
  },
];

export default function ProcessSection() {
  return (
    <section
      className="elementor-element elementor-element-4bfc468 e-con-full e-flex e-con e-parent nlh-process-section"
      data-id="4bfc468"
      data-element_type="container"
      aria-label="Our Process"
    >
      <div className="nlh-process-bg-overlay" aria-hidden="true" />
      
      <div
        className="elementor-element elementor-element-bbec2e9 e-con-full e-flex e-con e-child nlh-process-inner"
        data-id="bbec2e9"
        data-element_type="container"
      >
        {/* Header Block */}
        <div
          className="elementor-element elementor-element-2cd4491 e-con-full e-flex e-con e-child nlh-process-header"
          data-id="2cd4491"
          data-element_type="container"
        >
          <div
            className="elementor-element elementor-element-45c9294 elementor-widget elementor-widget-button"
            data-id="45c9294"
            data-element_type="widget"
            data-widget_type="button.default"
          >
            <div className="elementor-widget-container">
              <div className="nlh-process-badge">
                <span className="nlh-process-badge-dot" aria-hidden="true" />
                <span>How We Work</span>
              </div>
            </div>
          </div>

          <div
            className="elementor-element elementor-element-7bd2f04 elementor-widget elementor-widget-heading"
            data-id="7bd2f04"
            data-element_type="widget"
            data-widget_type="heading.default"
          >
            <div className="elementor-widget-container">
              <h2 className="elementor-heading-title elementor-size-default nlh-process-title">
                Our Simple,{" "}
                <span className="nlh-process-title-accent">
                  Stress-Free Process
                </span>
              </h2>
            </div>
          </div>

          <div
            className="elementor-element elementor-element-c93c3bf elementor-widget elementor-widget-text-editor"
            data-id="c93c3bf"
            data-element_type="widget"
            data-widget_type="text-editor.default"
          >
            <div className="elementor-widget-container nlh-process-desc">
              <p>
                At <strong>The Next Level Handyman LLC</strong>, we believe in
                transparency and quality from your first call to the final
                walk-through. Our proven, detail-oriented process ensures your
                project is completed to the highest standard of craftsmanship,
                with zero hassle for you.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Step Cards Grid with Connected Flow Line */}
        <div
          className="elementor-element elementor-element-41be5c5 e-con-full e-flex e-con e-child nlh-process-grid"
          data-id="41be5c5"
          data-element_type="container"
        >
          <div className="nlh-process-connector" aria-hidden="true" />
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.containerId}
              className={`elementor-element elementor-element-${step.containerId} e-con-full e-flex e-con e-child nlh-process-card`}
              data-id={step.containerId}
              data-element_type="container"
            >
              <div className="nlh-process-card-top-accent" aria-hidden="true" />

              {/* Step Number Tag */}
              <div className="nlh-process-step-tag">
                <span className="nlh-process-step-num">Step {step.stepNumber}</span>
              </div>

              {/* Luminous Background Image Pod */}
              <div
                className={`elementor-element elementor-element-${step.imgWidgetId} elementor-widget elementor-widget-image nlh-process-icon-pod`}
                data-id={step.imgWidgetId}
                data-element_type="widget"
                data-widget_type="image.default"
              >
                <div className="elementor-widget-container nlh-process-icon-wrap">
                  <img
                    src={step.img}
                    alt={step.title}
                    loading="lazy"
                    className="nlh-process-icon-img"
                  />
                </div>
              </div>

              {/* Step Title */}
              <div
                className={`elementor-element elementor-element-${step.headingWidgetId} elementor-widget elementor-widget-heading nlh-process-card-heading`}
                data-id={step.headingWidgetId}
                data-element_type="widget"
                data-widget_type="heading.default"
              >
                <div className="elementor-widget-container">
                  <h3 className="elementor-heading-title elementor-size-default nlh-process-card-title">
                    {step.title}
                  </h3>
                </div>
              </div>

              {/* Step Description */}
              <div
                className={`elementor-element elementor-element-${step.textWidgetId} elementor-widget elementor-widget-text-editor nlh-process-card-desc`}
                data-id={step.textWidgetId}
                data-element_type="widget"
                data-widget_type="text-editor.default"
              >
                <div className="elementor-widget-container">
                  <p>{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
