
"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// Google Drive Image URL
const driveImg = (id) =>
  `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;

// Gallery Images
const baseSlides = [
  { id: 1, link: driveImg("1BRoezkffaBZMF-PsfEnuSlAWiBmqXFQe") },
  { id: 2, link: driveImg("1wrc_X1xEZCfROGhHz5ubYDHkW4DDIp19") },
  { id: 3, link: driveImg("1TT62Ih0k46tjip2KIjYzEzq4txljd8J8") },
  { id: 4, link: driveImg("1udAZHqal489eUjYwga8ybBMNePrCQVrX") },
  { id: 5, link: driveImg("1_SI3AgNScpbRO0NsnmYghj2_xnSfAKyd") },
  { id: 6, link: driveImg("1Yqe6dQMmfqeK8klBzLCqt0pY7SRvEnUN") },
  { id: 7, link: driveImg("1_4i5lF681uIIDTrTSn3kOsdESyEjHBFr") },
  { id: 8, link: driveImg("1Ac2VftzP_FkT60a5TGDles09MP_D4mgG") },
];


export default function StorySlide() {
  const slides = useMemo(
    () => [...baseSlides, ...baseSlides, ...baseSlides],
    []
  );

  const [activeIndex, setActiveIndex] = useState(13);
  const [offsetX, setOffsetX] = useState(0);

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const slideRefs = useRef([]);

  // Calculate carousel position
  const updateOffset = useCallback((index) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const activeSlide = slideRefs.current[index];

    if (!viewport || !track || !activeSlide) return;

    const viewportWidth = viewport.clientWidth;
    const trackWidth = track.scrollWidth;

    const slideCenter =
      activeSlide.offsetLeft + activeSlide.offsetWidth / 2;

    let targetOffset = viewportWidth / 2 - slideCenter;

    if (trackWidth <= viewportWidth) {
      targetOffset = 0;
    } else {
      targetOffset = Math.min(
        0,
        Math.max(viewportWidth - trackWidth, targetOffset)
      );
    }

    setOffsetX(targetOffset);
  }, []);

  useEffect(() => {
    updateOffset(activeIndex);
  }, [activeIndex, updateOffset]);

  useEffect(() => {
    const handleResize = () => updateOffset(activeIndex);

    window.addEventListener("resize", handleResize);

    return () =>
      window.removeEventListener("resize", handleResize);
  }, [activeIndex, updateOffset]);

  // Infinite navigation
  const goToSlide = useCallback(
    (index) => {
      const length = baseSlides.length;
      let next = (index + slides.length) % slides.length;

      if (next < length - 2) {
        next += length;
      } else if (next >= length * 2 + 2) {
        next -= length;
      }

      setActiveIndex(next);
    },
    [slides.length]
  );

  return (
    <section
      id="default-carousel"
      className="w-full border-t border-black/10 py-20 overflow-hidden"
    >
      <div
        ref={viewportRef}
        className="relative w-full h-[380px] sm:h-[460px] md:h-[540px] overflow-hidden"
      >
        {/* Image Track */}
        <div
          ref={trackRef}
          className="flex items-stretch h-full gap-3 sm:gap-4 will-change-transform"
          style={{
            width: "max-content",
            transform: `translateX(${offsetX}px)`,
            transition: "transform 0.5s ease-out",
          }}
        >
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;

            return (
              <img
                key={`${slide.id}-${index}`}
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                src={slide.link}
                alt={`Gallery image ${slide.id}`}
                loading={index < 16 ? "eager" : "lazy"}
                onLoad={() => {
                  if (index === activeIndex) {
                    updateOffset(activeIndex);
                  }
                }}
                onError={(e) => {
                  console.error(
                    "Image failed to load:",
                    slide.link
                  );
                  e.currentTarget.style.display = "none";
                }}
                onClick={() => goToSlide(index)}
                aria-current={isActive}
                className={`h-full w-auto max-w-none shrink-0 object-cover cursor-pointer transition-opacity duration-300 ${
                  isActive
                    ? "opacity-100"
                    : "opacity-100 hover:opacity-100"
                }`}
              />
            );
          })}
        </div>

        {/* Previous Button */}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => goToSlide(activeIndex - 1)}
          className="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-3 sm:px-5 cursor-pointer group"
        >
          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-black/50 text-white group-hover:bg-black/75">
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m15 19-7-7 7-7"
              />
            </svg>
          </span>
        </button>

        {/* Next Button */}
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => goToSlide(activeIndex + 1)}
          className="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-3 sm:px-5 cursor-pointer group"
        >
          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-black/50 text-white group-hover:bg-black/75">
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m9 5 7 7-7 7"
              />
            </svg>
          </span>
        </button>
      </div>
    </section>
  );
}
