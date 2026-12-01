"use client";

import React, { useState, useEffect } from "react";

export interface SlideItem {
  id?: number | string;
  url: string;
  alt?: string;
  caption?: string;
}

interface HeroSlideshowProps {
  slides: SlideItem[];
  activeIndex?: number;
  onSlideChange?: (index: number) => void;
  autoPlayInterval?: number;
}

export default function HeroSlideshow({
  slides,
  activeIndex: controlledIndex,
  onSlideChange,
  autoPlayInterval = 6000,
}: HeroSlideshowProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const isControlled = typeof controlledIndex === "number";
  const currentIndex = isControlled ? controlledIndex : internalIndex;

  useEffect(() => {
    if (slides.length <= 1) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      const next = (currentIndex + 1) % slides.length;
      if (!isControlled) {
        setInternalIndex(next);
      }
      onSlideChange?.(next);
    }, autoPlayInterval);

    return () => window.clearInterval(timer);
  }, [slides.length, currentIndex, isControlled, onSlideChange, autoPlayInterval]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className="nlh-hero-slideshow" aria-hidden="true">
      {slides.map((slide, idx) => (
        <div
          key={slide.url + idx}
          className={`nlh-hero-slide${idx === currentIndex ? " is-active" : ""}`}
        >
          <img
            src={slide.url}
            alt={slide.alt || "The Next Level Handyman Project Showcase"}
            fetchPriority={idx === 0 ? "high" : "low"}
            loading={idx === 0 ? undefined : "lazy"}
            width={1440}
            height={667}
          />
        </div>
      ))}
    </div>
  );
}
