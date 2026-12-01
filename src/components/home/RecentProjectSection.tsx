import React from "react";
import Link from "next/link";
import NestedProjectTabs, { ProjectTabItem } from "@/components/NestedProjectTabs";

const PROJECT_TABS: ProjectTabItem[] = [
  {
    id: "5c13967",
    title: "Home Remodeling",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
        <path d="M9 21v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6" />
      </svg>
    ),
    images: [
      { id: 524, url: "/images/g1-1.png", alt: "Home Remodeling Project 1" },
      { id: 525, url: "/images/g2-1.png", alt: "Home Remodeling Project 2" },
      { id: 526, url: "/images/g3-1.png", alt: "Home Remodeling Project 3" },
      { id: 539, url: "/images/g4.png", alt: "Home Remodeling Project 4" },
      { id: 540, url: "/images/g5.png", alt: "Home Remodeling Project 5" },
      { id: 541, url: "/images/g6.png", alt: "Home Remodeling Project 6" },
      { id: 542, url: "/images/bath1.jpg", alt: "Custom Bathroom Remodel 1" },
      { id: 543, url: "/images/bath2.jpg", alt: "Custom Bathroom Remodel 2" },
      { id: 544, url: "/images/bath3.jpg", alt: "Custom Bathroom Remodel 3" },
      { id: 545, url: "/images/kit1.jpg", alt: "Custom Kitchen Remodel 1" },
      { id: 546, url: "/images/kit2.jpg", alt: "Custom Kitchen Remodel 2" },
      { id: 547, url: "/images/kit3.jpg", alt: "Custom Kitchen Remodel 3" },
    ],
  },
  {
    id: "1bdd744",
    title: "Expert Installations",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
    images: [
      { id: 1320, url: "/images/gg1.jpg", alt: "Expert Installation 1" },
      { id: 1321, url: "/images/gg2.jpg", alt: "Expert Installation 2" },
      { id: 1322, url: "/images/gg3.jpg", alt: "Expert Installation 3" },
      { id: 1323, url: "/images/gg4.jpg", alt: "Expert Installation 4" },
      { id: 1324, url: "/images/gg5.jpg", alt: "Expert Installation 5" },
      { id: 1325, url: "/images/gg6.jpg", alt: "Expert Installation 6" },
      { id: 1326, url: "/images/win1.jpg", alt: "Window Installation 1" },
      { id: 1327, url: "/images/win2.jpg", alt: "Window Installation 2" },
      { id: 1328, url: "/images/win3.jpg", alt: "Window Installation 3" },
      { id: 1329, url: "/images/floor1.jpg", alt: "Flooring Installation 1" },
      { id: 1350, url: "/images/floor2.jpg", alt: "Flooring Installation 2" },
      { id: 1351, url: "/images/floor3.jpg", alt: "Flooring Installation 3" },
    ],
  },
  {
    id: "cf776b1",
    title: "Repairs & Maintenance",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    images: [
      { id: 1330, url: "/images/ggg1.jpg", alt: "Repairs & Maintenance 1" },
      { id: 1331, url: "/images/ggg2.jpg", alt: "Repairs & Maintenance 2" },
      { id: 1332, url: "/images/ggg3.jpg", alt: "Repairs & Maintenance 3" },
      { id: 1333, url: "/images/ggg4.jpg", alt: "Repairs & Maintenance 4" },
      { id: 1334, url: "/images/ggg5.jpg", alt: "Repairs & Maintenance 5" },
      { id: 1335, url: "/images/ggg6.jpg", alt: "Repairs & Maintenance 6" },
      { id: 1336, url: "/images/dry-1.jpg", alt: "Drywall Repair 1" },
      { id: 1337, url: "/images/dry2.jpg", alt: "Drywall Repair 2" },
      { id: 1338, url: "/images/dry4.jpg", alt: "Drywall Repair 3" },
      { id: 1339, url: "/images/dry5.jpg", alt: "Drywall Repair 4" },
      { id: 1352, url: "/images/h1.jpg", alt: "Handyman Repair 1" },
      { id: 1353, url: "/images/h2.jpg", alt: "Handyman Repair 2" },
    ],
  },
  {
    id: "8cf9300",
    title: "General Contracting",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <line x1="9" y1="8" x2="15" y2="8" />
        <line x1="9" y1="12" x2="15" y2="12" />
        <line x1="9" y1="16" x2="13" y2="16" />
      </svg>
    ),
    images: [
      { id: 1340, url: "/images/gggg1.jpg", alt: "General Contracting 1" },
      { id: 1341, url: "/images/gggg2.jpg", alt: "General Contracting 2" },
      { id: 1342, url: "/images/gggg3.jpg", alt: "General Contracting 3" },
      { id: 1343, url: "/images/gggg4.jpg", alt: "General Contracting 4" },
      { id: 1344, url: "/images/gggg5.jpg", alt: "General Contracting 5" },
      { id: 1345, url: "/images/gggg6.jpg", alt: "General Contracting 6" },
      { id: 1346, url: "/images/gen1.jpg", alt: "General Contracting Build 1" },
      { id: 1347, url: "/images/gen22.jpg", alt: "General Contracting Build 2" },
      { id: 1348, url: "/images/gen33.jpg", alt: "General Contracting Build 3" },
      { id: 1349, url: "/images/gen44.jpg", alt: "General Contracting Build 4" },
      { id: 1354, url: "/images/gen55.jpg", alt: "General Contracting Build 5" },
      { id: 1355, url: "/images/h3.jpg", alt: "General Contracting Build 6" },
    ],
  },
];

export default function RecentProjectSection() {
  return (
    <section
      className="elementor-element elementor-element-3b15e5c e-con-full e-flex e-con e-parent nlh-projects-section"
      data-id="3b15e5c"
      data-element_type="container"
      aria-label="Recent Projects"
    >
      <div
        className="elementor-element elementor-element-15e899f e-con-full e-flex e-con e-child nlh-projects-inner"
        data-id="15e899f"
        data-element_type="container"
      >
        <div
          className="elementor-element elementor-element-8adc900 e-con-full e-flex e-con e-child nlh-projects-container"
          data-id="8adc900"
          data-element_type="container"
        >
          <div
            className="elementor-element elementor-element-3f858bc e-con-full e-flex e-con e-child nlh-projects-content"
            data-id="3f858bc"
            data-element_type="container"
          >
            {/* Eyebrow Badge */}
            <div className="nlh-projects-header">
              <div className="nlh-projects-badge">
                <span className="nlh-projects-badge-dot" aria-hidden="true" />
                <span>Recent Projects</span>
              </div>

              <h2 className="elementor-heading-title elementor-size-default nlh-projects-title">
                Our Latest{" "}
                <span className="nlh-projects-title-accent">
                  Completed Projects
                </span>
              </h2>

              <div className="nlh-projects-divider" aria-hidden="true">
                <span className="nlh-projects-bar-primary" />
                <span className="nlh-projects-bar-secondary" />
              </div>

              <p className="nlh-projects-subtitle">
                Explore our verified craftsmanship across Bradley, Bourbonnais,
                and Kankakee County. Click any photo to inspect full-resolution details.
              </p>
            </div>

            {/* Nested Project Tabs (4 images per row x 3 rows = 12 images) */}
            <div
              className="elementor-element elementor-element-1a51787 elementor-widget elementor-widget-nested-tabs nlh-projects-tabs-widget"
              data-id="1a51787"
              data-element_type="widget"
              data-widget_type="nested-tabs.default"
            >
              <div className="elementor-widget-container">
                <NestedProjectTabs tabs={PROJECT_TABS} columns={4} />
              </div>
            </div>

            {/* View More Images CTA Button */}
            <div className="nlh-projects-more-wrap">
              <Link href="/our-works/" className="nlh-projects-more-btn">
                <span>View More Images</span>
                <svg
                  width="16"
                  height="16"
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
              <span className="nlh-projects-more-note">
                Explore 67+ full project photos &amp; before-and-after sliders
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
