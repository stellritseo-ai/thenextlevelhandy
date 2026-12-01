"use client";

import React, { useState, useRef } from "react";

interface BeforeAfterProps {
  beforeUrl: string;
  afterUrl: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeAlt?: string;
  afterAlt?: string;
}

export default function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  beforeLabel = "Before",
  afterLabel = "After",
  beforeAlt = "Before work",
  afterAlt = "After work",
}: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, pct)));
  };

  return (
    <div
      ref={containerRef}
      className="nlh-ba-slider"
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
    >
      {/* After Image (Full Background) */}
      <img
        src={afterUrl}
        alt={afterAlt}
        className="nlh-ba-img nlh-ba-after"
        loading="lazy"
        draggable={false}
      />

      {/* Before Image (Clipped to left side) */}
      <div
        className="nlh-ba-before-wrap"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeUrl}
          alt={beforeAlt}
          className="nlh-ba-img nlh-ba-before"
          loading="lazy"
          draggable={false}
        />
      </div>

      {/* Labels */}
      {beforeLabel && (
        <span className="nlh-ba-label nlh-ba-label-before">{beforeLabel}</span>
      )}
      {afterLabel && (
        <span className="nlh-ba-label nlh-ba-label-after">{afterLabel}</span>
      )}

      {/* Handle */}
      <div className="nlh-ba-handle" style={{ left: `${position}%` }} aria-hidden="true">
        <span className="nlh-ba-line" />
        <span className="nlh-ba-knob">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 7L4 12L9 17M15 7L20 12L15 17"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      {/* Accessible Keyboard Range Input */}
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(position)}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="nlh-ba-range"
        aria-label="Slide to compare before and after photos"
      />
    </div>
  );
}
