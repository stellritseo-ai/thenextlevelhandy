import React from "react";
import Link from "next/link";
import FaqAccordion, { AccordionItemData } from "@/components/FaqAccordion";

const FAQ_ITEMS: AccordionItemData[] = [
  {
    _id: "d14bf8a",
    acc_title: "What areas do you serve?",
    acc_content:
      "<p>We are proud to serve Bradley, IL, and the surrounding 20-mile radius. This includes Kankakee, Bourbonnais, Manteno, Momence, Herscher, Grant Park, and the greater Kankakee County area. Contact us with your address to confirm we service your location!</p>",
    ekit_acc_is_active: "yes",
  },
  {
    _id: "e50390e",
    acc_title: "Are you licensed and insured?",
    acc_content:
      "<p>Absolutely. The Next Level Handyman LLC is fully <strong>licensed, insured, and bonded</strong>. We are also <strong>BBB Accredited</strong>. This is our commitment to your protection, ensuring all work is performed to professional standards and that you are covered in the rare event of an accident or damage.</p>",
    ekit_acc_is_active: "",
  },
  {
    _id: "caec61d",
    acc_title: "What is your experience, and what services do you offer?",
    acc_content:
      "<p>Owner <strong>Ken Farris</strong> brings <strong>30 years of hands-on experience</strong> to every project. We offer a comprehensive range of services, including (but not limited to): kitchen and bathroom remodeling, basement finishing, drywall repair/installation, door/window installation, flooring, tiling, appliance installation, shelving, porch work, and general handyman repairs. We specialize in both <strong>residential and commercial</strong> projects.</p>",
    ekit_acc_is_active: "",
  },
  {
    _id: "28c2820",
    acc_title: "How do estimates and pricing work?",
    acc_content:
      "<p>We offer <strong>free, detailed, and upfront estimates</strong>. After discussing your project, we will visit your property to assess the scope, take measurements, and provide a transparent, written quote. There are no hidden fees, and we ensure you understand all costs before any work begins.</p>",
    ekit_acc_is_active: "",
  },
  {
    _id: "b5cfa0a",
    acc_title: "What are your hours, and how do I schedule service?",
    acc_content:
      '<p>Our regular business hours are <strong>Monday through Saturday, 8:00 AM to 4:00 PM</strong>. The best way to schedule a free estimate or service is to call or text Ken directly at <a href="tel:(708) 551-8296"><strong>(708) 551-8296</strong></a>. You can also email us at <strong>thenextlevelhandymanllc@gmail.com</strong>. We strive to return all inquiries promptly within one business day.</p>',
    ekit_acc_is_active: "",
  },
];

export default function FaqsSection() {
  return (
    <section
      className="nlh-faq2-section"
      aria-label="Frequently Asked Questions"
    >
      <div className="nlh-faq2-container">
        <div className="nlh-faq2-grid">
          {/* Left Column: Intro + Framed Visual Card + Quick Call Strip */}
          <div className="nlh-faq2-left">
            <div className="nlh-faq2-badge">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <span>Common Inquiries</span>
            </div>

            <h2 className="nlh-faq2-title">
              Frequently Asked{" "}
              <span className="nlh-faq2-accent">Questions</span>
            </h2>

            <div className="nlh-faq2-bars" aria-hidden="true">
              <span className="nlh-faq2-bar-primary" />
              <span className="nlh-faq2-bar-secondary" />
            </div>

            <p className="nlh-faq2-desc">
              Got questions? We have answers. Find quick info on our most common
              services and policies. For direct, expert advice on your project,
              call Ken at{" "}
              <a href="tel:(708) 551-8296" className="nlh-faq2-phone-inline">
                (708) 551-8296
              </a>
              .
            </p>

            {/* Framed Illustration Card + Quick Help Footer */}
            <div className="nlh-faq2-media-card">
              <div className="nlh-faq2-media-img-wrap">
                <img
                  src="/images/faq-bg.png"
                  alt="Frequently Asked Questions - The Next Level Handyman LLC"
                  loading="lazy"
                  className="nlh-faq2-media-img"
                />
              </div>
              <div className="nlh-faq2-help-strip">
                <div>
                  <span className="nlh-faq2-help-label">Still have a question?</span>
                  <span className="nlh-faq2-help-sub">Talk directly with Ken Farris</span>
                </div>
                <Link href="/free-estimate/" className="nlh-faq2-help-btn">
                  Ask Ken →
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Numbered Modern Accordion */}
          <div className="nlh-faq2-right">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>

        {/* Bottom 3-Column Trust Summary Bar (matching electrical/FAQSection.tsx) */}
        <div className="nlh-faq2-trust-bar">
          <div className="nlh-faq2-trust-item">
            <div className="nlh-faq2-trust-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
            </div>
            <div>
              <h3 className="nlh-faq2-trust-title">Licensed, Bonded &amp; Insured</h3>
              <p className="nlh-faq2-trust-copy">
                BBB Accredited (A+) with 30 years of trusted local craftsmanship.
              </p>
            </div>
          </div>

          <div className="nlh-faq2-trust-item">
            <div className="nlh-faq2-trust-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <polyline points="9 15 11 17 15 13" />
              </svg>
            </div>
            <div>
              <h3 className="nlh-faq2-trust-title">Free Upfront Estimates</h3>
              <p className="nlh-faq2-trust-copy">
                Clear, written quotes on-site with zero hidden fees before work starts.
              </p>
            </div>
          </div>

          <div className="nlh-faq2-trust-item">
            <div className="nlh-faq2-trust-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div>
              <h3 className="nlh-faq2-trust-title">20-Mile Bradley Radius</h3>
              <p className="nlh-faq2-trust-copy">
                Serving Bradley, Bourbonnais, Kankakee, Manteno, Momence &amp; nearby towns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
