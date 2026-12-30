"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
import { SectionLabel } from "../components/portfolio/Primitives";
import "../styles/merchandising.css";

const images = [
  {
    src: "/pedro_vma/w_island.WebP",
    label: "Women’s island",
    alt: "PEDRO women’s island merchandising display",
  },
  {
    src: "/pedro_vma/window.WebP",
    label: "Window display",
    alt: "PEDRO window display with mannequins, bags, and footwear",
  },
  {
    src: "/pedro_vma/man_bag_wall.WebP",
    label: "Men’s bag wall",
    alt: "PEDRO curved wall display of men’s bags and backpacks",
  },
  {
    src: "/pedro_vma/island.WebP",
    label: "Island display",
    alt: "PEDRO island merchandising display",
  },
  {
    src: "/pedro_vma/woman_wall.WebP",
    label: "Women’s display",
    alt: "PEDRO women’s handbags arranged around a planted circular display",
  },
];

export function VisualMerchandising() {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const isOpen = active !== null;
  const selected = active === null ? null : images[active];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const navigate = (direction: number) => {
    setActive((current) =>
      current === null
        ? null
        : (current + direction + images.length) % images.length,
    );
  };

  const scrollGallery = (direction: number) => {
    const gallery = galleryRef.current;
    const tile = gallery?.firstElementChild;
    if (!gallery || !tile) return;
    const gap = Number.parseFloat(getComputedStyle(gallery).columnGap) || 0;
    gallery.scrollBy({
      left: direction * (tile.getBoundingClientRect().width + gap),
    });
  };

  return (
    <section
      id="visual-merchandising"
      className="section-padding"
      aria-labelledby="merchandising-title"
    >
      <SectionLabel>PEDRO · Retail displays</SectionLabel>
      <div className="merchandising-gallery-header">
        <h2 id="merchandising-title" className="merchandising-title">
          PEDRO - Visual Merchandising
        </h2>
        <div className="merchandising-gallery-controls">
          <button
            type="button"
            className="merchandising-control"
            aria-label="Scroll gallery left"
            aria-controls="merchandising-gallery"
            onClick={() => scrollGallery(-1)}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="merchandising-control"
            aria-label="Scroll gallery right"
            aria-controls="merchandising-gallery"
            onClick={() => scrollGallery(1)}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        ref={galleryRef}
        id="merchandising-gallery"
        className="merchandising-grid"
        role="region"
        aria-label="Visual Merchandising photos"
        tabIndex={0}
      >
        {images.map((image, index) => (
          <button
            key={image.src}
            className="merchandising-tile"
            type="button"
            aria-label={`Preview ${image.label}`}
            aria-haspopup="dialog"
            onClick={() => setActive(index)}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 600px) 50vw, (max-width: 1024px) 33vw, 20vw"
            />
            <span className="merchandising-caption">
              {image.label}
              <FiMaximize2 aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
      <p className="merchandising-description">
        Some pictures showcasing my work and hands-on experience in visual
        merchandising at PEDRO.
      </p>
      <dialog
        ref={dialogRef}
        className="merchandising-lightbox"
        aria-labelledby="merchandising-preview-title"
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const bounds = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < bounds.left ||
              event.clientX > bounds.right ||
              event.clientY < bounds.top ||
              event.clientY > bounds.bottom
            )
              setActive(null);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            navigate(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <header className="merchandising-lightbox-header">
          <h3 id="merchandising-preview-title">
            {selected?.label ?? "Image preview"}
          </h3>
          <button
            type="button"
            className="merchandising-control"
            aria-label="Close preview"
            onClick={() => setActive(null)}
          >
            <FiX aria-hidden="true" />
          </button>
        </header>
        <div className="merchandising-preview">
          {selected && (
            <Image
              src={selected.src}
              alt={selected.alt}
              fill
              sizes="(max-width: 1200px) 94vw, 1200px"
            />
          )}
        </div>
        <footer className="merchandising-lightbox-footer">
          <button
            type="button"
            className="merchandising-control"
            aria-label="Previous image"
            onClick={() => navigate(-1)}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <p aria-live="polite">
            {active === null ? 0 : active + 1} / {images.length}
          </p>
          <button
            type="button"
            className="merchandising-control"
            aria-label="Next image"
            onClick={() => navigate(1)}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </footer>
      </dialog>
    </section>
  );
}
