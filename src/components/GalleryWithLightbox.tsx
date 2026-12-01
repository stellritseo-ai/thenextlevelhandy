"use client";

import React, { useState, useRef, useEffect } from "react";

export interface GalleryImageItem {
  id?: number | string;
  url: string;
  alt?: string;
}

interface GalleryWithLightboxProps {
  images: GalleryImageItem[];
  columns?: number;
  aspectRatio?: string;
  gap?: number;
}

export default function GalleryWithLightbox({
  images,
  columns = 4,
  aspectRatio = "3:2",
  gap = 10,
}: GalleryWithLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openAt = (idx: number) => {
    setActiveIndex(idx);
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
  };

  const closeLightbox = () => {
    const dlg = dialogRef.current;
    if (dlg && dlg.open) {
      dlg.close();
    }
    setActiveIndex(null);
  };

  // Fallback for browsers without native <dialog closedby="any"> support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => setActiveIndex(null);
    dialog.addEventListener("close", onClose);

    let cleanupClick: (() => void) | undefined;
    if (
      typeof HTMLDialogElement !== "undefined" &&
      !("closedBy" in HTMLDialogElement.prototype)
    ) {
      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isDialogContent) {
          dialog.close();
        }
      };
      dialog.addEventListener("click", handleBackdropClick);
      cleanupClick = () =>
        dialog.removeEventListener("click", handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener("close", onClose);
      if (cleanupClick) cleanupClick();
    };
  }, []);

  // Keyboard Prev/Next inside open lightbox
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % images.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + images.length) % images.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, images.length]);

  const ratioParts = aspectRatio.split(":").map(Number);
  const cssAspect =
    ratioParts.length === 2 && ratioParts[0] && ratioParts[1]
      ? `${ratioParts[0]} / ${ratioParts[1]}`
      : "3 / 2";

  return (
    <>
      <div
        className="nlh-gallery-grid elementor-gallery__container e-gallery-container e-gallery-grid e-gallery--ltr"
        style={
          {
            "--nlh-cols": columns,
            "--nlh-gap": `${gap}px`,
            "--nlh-aspect": cssAspect,
          } as React.CSSProperties
        }
      >
        {images.map((img, idx) => (
          <button
            key={`${img.url}-${idx}`}
            type="button"
            className="e-gallery-item elementor-gallery-item nlh-gallery-item"
            onClick={() => openAt(idx)}
            aria-label={img.alt || `View project photo ${idx + 1}`}
          >
            <div className="e-gallery-image elementor-gallery-item__image nlh-gallery-thumb">
              <img
                src={img.url}
                alt={img.alt || `Project photo ${idx + 1}`}
                loading="lazy"
              />
            </div>
            <div className="elementor-gallery-item__overlay" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="nlh-lightbox-dialog"
        aria-label="Project photo viewer"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {activeIndex !== null && images[activeIndex] && (
          <div className="nlh-lightbox-inner">
            <div className="nlh-lightbox-topbar">
              <span className="nlh-lightbox-counter">
                {activeIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                className="nlh-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                autoFocus
              >
                ✕
              </button>
            </div>

            <div className="nlh-lightbox-stage">
              {images.length > 1 && (
                <button
                  type="button"
                  className="nlh-lightbox-nav nlh-lightbox-prev"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + images.length) % images.length
                    )
                  }
                  aria-label="Previous photo"
                >
                  ‹
                </button>
              )}

              <img
                src={images[activeIndex].url}
                alt={
                  images[activeIndex].alt || `Project photo ${activeIndex + 1}`
                }
                className="nlh-lightbox-img"
              />

              {images.length > 1 && (
                <button
                  type="button"
                  className="nlh-lightbox-nav nlh-lightbox-next"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % images.length)
                  }
                  aria-label="Next photo"
                >
                  ›
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
