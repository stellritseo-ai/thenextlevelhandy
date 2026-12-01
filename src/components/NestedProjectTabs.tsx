"use client";

import React, { useState, useId } from "react";
import GalleryWithLightbox, { GalleryImageItem } from "./GalleryWithLightbox";

export interface ProjectTabItem {
  id: string;
  title: string;
  iconClass?: string;
  icon?: React.ReactNode;
  images: GalleryImageItem[];
}

export default function NestedProjectTabs({
  tabs,
  columns = 4,
}: {
  tabs: ProjectTabItem[];
  columns?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();

  if (!tabs || tabs.length === 0) return null;

  return (
    <div className="e-n-tabs" data-touch-mode="false">
      <div
        className="e-n-tabs-heading"
        role="tablist"
        aria-label="Completed Project Categories"
      >
        {tabs.map((tab, idx) => {
          const isSelected = idx === activeIndex;
          const tabDomId = `${baseId}-tab-${idx}`;
          return (
            <button
              key={tab.id || idx}
              id={tabDomId}
              type="button"
              role="tab"
              className={`e-n-tab-title${isSelected ? " e-active" : ""}`}
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              data-tab-index={idx + 1}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => {
                let nextIdx: number | null = null;
                if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                  nextIdx = (idx + 1) % tabs.length;
                } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                  nextIdx = (idx - 1 + tabs.length) % tabs.length;
                } else if (e.key === "Home") {
                  nextIdx = 0;
                } else if (e.key === "End") {
                  nextIdx = tabs.length - 1;
                }
                if (nextIdx !== null) {
                  e.preventDefault();
                  setActiveIndex(nextIdx);
                  document.getElementById(`${baseId}-tab-${nextIdx}`)?.focus();
                }
              }}
            >
              {tab.icon ? (
                <span className="e-n-tab-icon nlh-tab-svg" aria-hidden="true">
                  {tab.icon}
                </span>
              ) : tab.iconClass ? (
                <span className="e-n-tab-icon" aria-hidden="true">
                  <i className={tab.iconClass}></i>
                </span>
              ) : null}
              <span className="e-n-tab-title-text">{tab.title}</span>
              <span className="nlh-tab-count" aria-hidden="true">
                {tab.images.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="e-n-tabs-content">
        {tabs.map((tab, idx) => {
          const isSelected = idx === activeIndex;
          const tabDomId = `${baseId}-tab-${idx}`;
          return (
            <div
              key={tab.id || idx}
              role="tabpanel"
              aria-labelledby={tabDomId}
              hidden={!isSelected}
              className={`e-con-full e-flex e-con e-child${
                isSelected ? " e-active" : ""
              }`}
            >
              <GalleryWithLightbox
                images={tab.images}
                columns={columns}
                aspectRatio="4:3"
                gap={18}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
