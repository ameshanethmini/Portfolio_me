"use client";

import { useEffect, useState } from "react";

type ProjectPreviewCarouselProps = {
  title: string;
  images: string[];
  fit?: "contain" | "cover";
};

export default function ProjectPreviewCarousel({
  title,
  images,
  fit = "contain",
}: ProjectPreviewCarouselProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % images.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, [images.length]);

  return (
    <div
      className={`project-preview-media project-preview-carousel${
        fit === "cover" ? " project-preview-carousel--cover" : ""
      }`}
    >
      {images.map((src, slideIndex) => (
        <div
          key={src}
          className={`project-preview-slide ${slideIndex === index ? "is-active" : ""}`}
          role="img"
          aria-label={`${title} preview ${slideIndex + 1} of ${images.length}`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}
      {images.length > 1 ? (
        <div className="project-preview-dots" aria-hidden="true">
          {images.map((src, dotIndex) => (
            <span
              key={src}
              className={dotIndex === index ? "is-active" : ""}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
