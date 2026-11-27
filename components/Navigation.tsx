"use client";

// Site header. Four plain links (the Kindling navigation rule); the
// "Free Market Analysis" button isn't part of the menu. Same structure as every
// Kindling site: sticky, logo left, links with an active marker, today's hours
// and the main action on the right, and a full-screen phone menu that locks the
// page and closes on Escape.

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { OpenChip } from "@/components/OpenStatus";
import { NAV_LINKS, statewide } from "@/lib/statewide";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-rule bg-mist">
        <div className="wrap flex h-[76px] items-center justify-between gap-6 lg:h-[84px]">
          <Link href="/" onClick={close} aria-label={`${statewide.name}, home`} className="shrink-0">
            {/* Their logo as published (a 197px image). Fine for the demo. */}
            <Image src="/brand/statewide-logo.png" alt="State Wide Real Estate" width={197} height={78} priority className="h-[48px] w-auto lg:h-[54px]" />
          </Link>

          {/* Desktop links */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-3">
              {NAV_LINKS.map((l) => {
                const active = isActive(l.href);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex flex-col items-center px-3 py-2 text-[15px] font-semibold transition-colors hover:text-navy ${active ? "text-navy" : "text-ink"}`}
                    >
                      {l.label}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-0.5 h-1.5 w-1.5 rounded-[2px] bg-red transition-opacity ${active ? "opacity-100" : "opacity-0"}`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop: today's hours + the main action */}
          <div className="hidden items-center gap-4 lg:flex">
            <OpenChip />
            <Link href="/sellers" className="btn btn-primary btn-sm">
              Free Market Analysis
            </Link>
          </div>

          {/* Phone: today's hours + menu button */}
          <div className="flex items-center gap-3 lg:hidden">
            <span className="hidden sm:block">
              <OpenChip />
            </span>
            <button
              type="button"
              onClick={() => setIsOpen((o) => !o)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="phone-menu"
              className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 border-navy transition-colors ${isOpen ? "bg-navy" : "bg-white"}`}
            >
              <span className="relative block h-3.5 w-5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="absolute left-0 block h-[2px] w-full rounded-full transition-all duration-200"
                    style={{
                      top: i === 0 ? 0 : i === 1 ? "6px" : "12px",
                      background: isOpen ? "var(--white)" : "var(--badge-navy)",
                      opacity: isOpen && i === 1 ? 0 : 1,
                      transform: isOpen ? (i === 0 ? "translateY(6px) rotate(45deg)" : i === 2 ? "translateY(-6px) rotate(-45deg)" : "none") : "none",
                    }}
                  />
                ))}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen phone menu */}
      <div
        id="phone-menu"
        className={`fixed inset-0 z-40 overflow-y-auto bg-mist transition-opacity duration-300 lg:hidden ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="flex min-h-full flex-col px-6 pb-8 pt-[104px]">
          <nav aria-label="Main" className="flex-1">
            <ul className="space-y-1">
              {NAV_LINKS.map((l, i) => {
                const active = isActive(l.href);
                return (
                  <li key={l.href} className={isOpen ? "fade-in-up" : ""} style={{ animationDelay: `${i * 60}ms` }}>
                    <Link
                      href={l.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`display flex items-center gap-3 py-2 text-[38px] ${active ? "text-navy" : "text-ink"}`}
                    >
                      {l.label}
                      {active ? <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[3px] bg-red" /> : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className={`mt-9 flex flex-wrap items-center gap-4 pl-2 ${isOpen ? "fade-in-up" : ""}`} style={{ animationDelay: `${NAV_LINKS.length * 60}ms` }}>
              <Link href="/sellers" onClick={close} className="btn btn-primary">
                Free Market Analysis
              </Link>
            </div>
          </nav>
          <div className="mt-10 space-y-1 border-t border-rule pt-5 text-base">
            <a href={statewide.phoneHref} className="block font-bold text-navy">
              {statewide.phone}
            </a>
            <p className="text-slate">
              {statewide.address.corner} · {statewide.address.city}, {statewide.address.state}
            </p>
            <p className="text-slate">{statewide.hoursLine}</p>
          </div>
        </div>
      </div>
    </>
  );
}
