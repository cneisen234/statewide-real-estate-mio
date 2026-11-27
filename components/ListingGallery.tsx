"use client";

// A listing's photos: swipe, arrow keys and previous/next on the main photo, a
// thumbnail strip to jump around, and a tap to open the photo full size. The
// same functions as the Refind gallery, built in State Wide's look: a matted
// print with navy controls and a red counter rider.

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string };

function Arrow({ dir, onClick, label }: { dir: 1 | -1; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl bg-white/95 text-navy shadow-[0_8px_20px_-8px_rgba(11,29,46,0.5)] transition-transform hover:scale-105 ${dir === 1 ? "right-3" : "left-3"}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === 1 ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"} />
      </svg>
    </button>
  );
}

function Lightbox({ photos, index, onClose, onGo }: { photos: Photo[]; index: number; onClose: () => void; onGo: (d: number) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onGo(1);
      if (e.key === "ArrowLeft") onGo(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onGo]);

  const p = photos[index];
  return (
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[60] flex flex-col bg-[rgba(0,25,46,0.96)]" onClick={onClose}>
      <div className="flex items-center justify-between px-5 py-4 text-white" onClick={(e) => e.stopPropagation()}>
        <span className="rider">
          {index + 1} / {photos.length}
        </span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close photo viewer" className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-white/80 text-white">
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
        <Image src={p.src} alt={p.alt} fill sizes="100vw" className="object-contain px-4 pb-6 sm:px-20" />
        {photos.length > 1 && (
          <>
            <Arrow dir={-1} onClick={() => onGo(-1)} label="Previous photo" />
            <Arrow dir={1} onClick={() => onGo(1)} label="Next photo" />
          </>
        )}
      </div>
    </div>
  );
}

export default function ListingGallery({ photos, status }: { photos: Photo[]; status?: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const touchX = useRef<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const count = photos.length;
  const go = useCallback((d: number) => setActive((a) => (a + d + count) % count), [count]);
  const close = useCallback(() => setOpen(false), []);

  // Keep the current thumbnail in view in the strip.
  useEffect(() => {
    const el = strip.current;
    const on = el?.children[active] as HTMLElement | undefined;
    if (el && on) el.scrollTo({ left: on.offsetLeft - el.clientWidth / 2 + on.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div>
      <div
        className="mat relative"
        role="group"
        aria-roledescription="carousel"
        aria-label="Listing photos"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <div
          className="relative overflow-hidden rounded-[14px] bg-haze"
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${active * 100}%)` }}>
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setOpen(true)}
                tabIndex={i === active ? 0 : -1}
                aria-hidden={i !== active}
                aria-label={`Open photo ${i + 1} of ${count} full size`}
                className="relative block aspect-[4/3] min-w-full cursor-zoom-in"
              >
                <Image src={p.src} alt={p.alt} fill priority={i === 0} sizes="(max-width: 1024px) 94vw, 720px" className="object-cover" />
              </button>
            ))}
          </div>
          {count > 1 && (
            <>
              <Arrow dir={-1} onClick={() => go(-1)} label="Previous photo" />
              <Arrow dir={1} onClick={() => go(1)} label="Next photo" />
            </>
          )}
          <span className="rider pointer-events-none absolute bottom-4 left-4">
            {active + 1} / {count}
          </span>
          {status && <span className="rider pointer-events-none absolute right-4 top-4">{status}</span>}
        </div>
      </div>

      {count > 1 && (
        <div ref={strip} className="relative mt-4 flex gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none]">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === active}
              className={`relative aspect-[4/3] w-[92px] shrink-0 overflow-hidden rounded-[10px] border-[3px] transition-[border-color,opacity] ${i === active ? "border-navy" : "border-transparent opacity-70 hover:opacity-100"}`}
            >
              <Image src={p.src} alt="" fill sizes="92px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {open && <Lightbox photos={photos} index={active} onClose={close} onGo={go} />}
    </div>
  );
}
