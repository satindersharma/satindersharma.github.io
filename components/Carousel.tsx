"use client";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";

type CarouselItem = {
  id: string | number;
  title?: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt?: string;
  // Optional custom render
  render?: React.ReactNode;
};

export default function Carousel({
  items,
  autoplayMs = 3500,
  className = "",
}: {
  items: CarouselItem[];
  autoplayMs?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = items.length;
  const clampedIndex = useMemo(() => {
    if (count === 0) return 0;
    const m = ((index % count) + count) % count;
    return m;
  }, [index, count]);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef({
    startX: 0,
    startY: 0,
    isDragging: false,
    activePointerId: -1 as number,
    deltaX: 0,
    deltaY: 0,
  });

  // Autoplay
  useEffect(() => {
    if (count <= 1) return;
    if (isPaused) return;

    const t = window.setInterval(() => {
      setIndex((i) => i + 1);
    }, autoplayMs);

    return () => window.clearInterval(t);
  }, [autoplayMs, count, isPaused]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setIndex((i) => i - 1);
      if (e.key === "ArrowRight") setIndex((i) => i + 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const goPrev = () => setIndex((i) => i - 1);
  const goNext = () => setIndex((i) => i + 1);

  const onPointerDown = (e: React.PointerEvent) => {
    if (!viewportRef.current) return;

    // Only primary button/drag for mouse
    if (e.pointerType === "mouse" && e.button !== 0) return;

    dragRef.current.isDragging = true;
    dragRef.current.activePointerId = e.pointerId;
    dragRef.current.startX = e.clientX;
    dragRef.current.startY = e.clientY;
    dragRef.current.deltaX = 0;
    dragRef.current.deltaY = 0;

    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setIsPaused(true);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.isDragging) return;
    if (dragRef.current.activePointerId !== e.pointerId) return;

    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;

    dragRef.current.deltaX = dx;
    dragRef.current.deltaY = dy;

    // Prevent horizontal scroll while dragging
    if (Math.abs(dx) > Math.abs(dy)) e.preventDefault();

    // Apply immediate drag translate for "smooth" feel (no transition)
    const viewport = viewportRef.current;
    if (!viewport) return;

    const track = viewport.querySelector<HTMLElement>("[data-track]");
    if (!track) return;

    // Translate based on current card width (we use 100% per slide)
    // Use percent translate for responsiveness:
    // translateX = -index*100% + (dx / viewportWidth)*100%
    const vw = viewport.clientWidth || 1;
    const dragPercent = (dx / vw) * 100;

    track.style.transition = "none";
    track.style.transform = `translate3d(${-clampedIndex * 100 + dragPercent}%, 0, 0)`;
  };

  const onPointerUpOrCancel = (e: React.PointerEvent) => {
    if (!dragRef.current.isDragging) return;
    if (dragRef.current.activePointerId !== e.pointerId) return;

    dragRef.current.isDragging = false;

    const dx = dragRef.current.deltaX;
    const dy = dragRef.current.deltaY;

    const viewport = viewportRef.current;
    const vw = viewport?.clientWidth || 1;

    // Decide direction by horizontal swipe threshold
    const swipeThresholdPx = Math.max(40, vw * 0.12);

    const wasMostlyHorizontal = Math.abs(dx) > Math.abs(dy) * 1.2;

    // Restore transition and snap to computed slide
    const track = viewport?.querySelector<HTMLElement>("[data-track]");
    if (track) {
      track.style.transition = ""; // let Tailwind/default handle via class
      // Trigger a re-render transform (CSS handles)
    }

    if (wasMostlyHorizontal && Math.abs(dx) >= swipeThresholdPx) {
      if (dx < 0) goNext();
      else goPrev();
    } else {
      // Snap back to current index
      setIndex((i) => i); // no-op; forces rerender if needed
    }

    setIsPaused(false);
  };

  if (!items?.length) return null;

  return (
    <section
      className={`w-full ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="relative">
        {/* Viewport */}
        <div
          ref={viewportRef}
          className="overflow-hidden rounded-2xl"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUpOrCancel}
          onPointerCancel={onPointerUpOrCancel}
        >
          {/* Track */}
          <div
            data-track
            className="
              flex
              transition-transform
              duration-500
              ease-[cubic-bezier(.22,1,.36,1)]
              will-change-transform  transform-gpu
            "
            style={{
              transform: `translate3d(${-clampedIndex * 100}%, 0, 0)`,
            }}
          >
            {items.map((item) => (
              <div
                key={item.id}
                className="
                  w-full
                  flex-shrink-0
                  px-2 sm:px-3
                  md:px-4
                "
              >
                <div
                  className="
                    h-[620px] sm:h-[260px] md:h-[620px]
                    w-full
                    overflow-hidden
                    bg-zinc-900
                    rounded-2xl
                    shadow-sm
                    border
                    border-white/10
                    relative
                  "
                >
                  {item.render ? (
                    <div className="h-full w-full">{item.render}</div>
                  ) : (
                    <>
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt ?? item.title ?? "carousel item"}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 90vw, 70vw"
                        priority={clampedIndex === items.findIndex((x) => x.id === item.id)}
                        draggable={false}
                        className="object-cover select-none [transform:translateZ(0)] [backface-visibility:hidden]"
                      />
                      {(item.title || item.subtitle) && (
                        <div
                          className="
                            absolute bottom-0 left-0 right-0
                            bg-gradient-to-t from-black/70 to-transparent
                            px-4 pb-4 pt-8
                          "
                        >
                          {item.title && (
                            <div className="text-white font-semibold text-base sm:text-lg">
                              {item.title}
                            </div>
                          )}
                          {item.subtitle && (
                            <div className="text-white/80 text-sm sm:text-base mt-1">
                              {item.subtitle}
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <button
          type="button"
          onClick={goPrev}
          className="
            absolute left-3 top-1/2 -translate-y-1/2
            h-10 w-10
            rounded-full
            bg-white/10 hover:bg-white/20
            text-white
            backdrop-blur
            border border-white/10
            flex items-center justify-center
            transition
          "
          aria-label="Previous slide"
        >
          <span className="text-xl leading-none">‹</span>
        </button>

        <button
          type="button"
          onClick={goNext}
          className="
            absolute right-3 top-1/2 -translate-y-1/2
            h-10 w-10
            rounded-full
            bg-white/10 hover:bg-white/20
            text-white
            backdrop-blur
            border border-white/10
            flex items-center justify-center
            transition
          "
          aria-label="Next slide"
        >
          <span className="text-xl leading-none">›</span>
        </button>

        {/* Dots */}
        <div className="mt-3 flex items-center justify-center gap-2">
          {items.map((item, i) => {
            const active = i === clampedIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`
                  h-2.5 rounded-full transition-all
                  ${active ? "w-8 bg-white" : "w-2.5 bg-white/30 hover:bg-white/50"}
                `}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={active ? "true" : "false"}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
