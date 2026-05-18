
"use client";

import React from 'react'
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Icon({ name }: { name: string }) {
  switch (name) {
    case "mountain":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 18h18" />
          <path d="M5 18 10.2 9.7 13.4 14l2.2-3.4L19 18" />
          <path d="M9 8.2a1.1 1.1 0 1 0 2.2 0 1.1 1.1 0 0 0-2.2 0Z" />
        </svg>
      );
    case "compass":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M14.6 9.4 10 10l-.7 4.9 4.9-.6.4-4.9Z" />
        </svg>
      );
    case "speed":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 14a8 8 0 1 1 16 0" />
          <path d="M12 14 15.5 9.5" />
          <circle cx="12" cy="14" r="1" />
        </svg>
      );
    case "orbit":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M3 12c3-6 15-6 18 0-3 6-15 6-18 0Z" />
        </svg>
      );
    case "home":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11.5 12 5l8 6.5" />
          <path d="M6 10.8V19h12v-8.2" />
          <path d="M10 19v-5h4v5" />
        </svg>
      );
    case "dish":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5.8" />
          <path d="M12 12l4-4" />
          <path d="M5.5 18.5 8 16" />
        </svg>
      );
    case "pulse":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12h4l2.2-5 3.8 10 1.8-5H21" />
        </svg>
      );
    case "list":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 7h12" />
          <path d="M7 12h12" />
          <path d="M7 17h12" />
          <path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01" />
        </svg>
      );
    case "settings":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 8.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Z" />
          <path d="M4.8 12h2" />
          <path d="M17.2 12h2" />
          <path d="M12 4.8v2" />
          <path d="M12 17.2v2" />
        </svg>
      );
    case "help":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 17v.01" />
          <path d="M9.5 9a2.7 2.7 0 1 1 4.8 1.7c-.9 1-2.1 1.4-2.1 3" />
          <circle cx="12" cy="12" r="8.5" />
        </svg>
      );
    case "chip":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
          <path d="M9 9h6v6H9z" />
          <path d="M4 9h2M4 12h2M4 15h2M18 9h2M18 12h2M18 15h2M9 4v2M12 4v2M15 4v2M9 18v2M12 18v2M15 18v2" />
        </svg>
      );
    case "display":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="5" width="17" height="11" rx="2" />
          <path d="M8 19h8" />
        </svg>
      );
    case "refresh":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 12a8 8 0 1 1-2.2-5.5" />
          <path d="M20 4v4h-4" />
        </svg>
      );
    case "signal":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 18v-2" />
          <path d="M9 18v-5" />
          <path d="M13 18v-8" />
          <path d="M17 18V7" />
        </svg>
      );
    case "battery":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="7" width="14" height="10" rx="2" />
          <path d="M20 10v4" />
          <path d="M7 10v4M10 10v4M13 10v4" />
        </svg>
      );
    case "thermo":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 6.5a2 2 0 0 1 4 0V13a4 4 0 1 1-4 0Z" />
          <path d="M12 14v-5" />
        </svg>
      );
    default:
      return null;
  }
}
const Sidebar = () => {
  const pathname = usePathname();

  const items: Array<{ name: string; href: string; label: string; isActive: boolean }> = [
    { name: "home", href: "/", label: "Overview", isActive: pathname === "/" },
    { name: "dish", href: "/comms", label: "Antenna", isActive: pathname?.startsWith("/comms") ?? false },
    { name: "pulse", href: "#", label: "Telemetry", isActive: false },
    { name: "list", href: "#", label: "Logs", isActive: false },
    { name: "settings", href: "#", label: "Systems", isActive: false },
  ];

  const commsActive = pathname?.startsWith("/comms") ?? false;

  return (
      <>
      <div className="fixed left-0 top-0 z-50 flex h-14 w-full items-center justify-between border-b border-white/[0.08] bg-[rgba(4,10,22,0.72)] px-4 shadow-[0_18px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl lg:hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.10),transparent_45%),linear-gradient(to_bottom,rgba(255,255,255,0.03),transparent_24%)]" />

        <Link
          href="/"
          aria-label="Overview"
          title="Overview"
          className="relative flex h-10 w-10 items-center justify-center rounded-[16px] border border-white/[0.1] bg-[linear-gradient(180deg,rgba(18,35,64,0.95),rgba(5,12,24,0.95))]"
        >
          <div className="absolute inset-0 rounded-[16px] bg-[radial-gradient(circle_at_50%_0%,rgba(125,211,252,0.2),transparent_55%)]" />
          <div className="relative h-5 w-5">
            <div className="absolute inset-0 rotate-45 rounded-[6px] border-[2px] border-sky-300/90 shadow-[0_0_18px_rgba(125,211,252,0.45)]" />
            <div className="absolute inset-[4px] rotate-45 rounded-[3px] border border-white/55" />
          </div>
        </Link>

        <Link
          href="/comms"
          aria-label="Chat"
          title="Chat"
          aria-current={commsActive ? "page" : undefined}
          className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
            commsActive
              ? "border-sky-300/35 bg-sky-300/[0.12] text-sky-100 shadow-[0_0_22px_rgba(56,189,248,0.22)]"
              : "border-white/[0.08] bg-white/[0.04] text-white/70"
          }`}
        >
          <span className="text-sky-100/85">
            <Icon name="dish" />
          </span>
          <span className="tracking-[-0.02em]">Chat</span>
        </Link>
      </div>

      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-20 flex-col items-center justify-between border-r border-white/[0.08] bg-[rgba(4,10,22,0.72)] px-3 py-5 shadow-[18px_0_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl lg:flex lg:w-24">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-sky-200/25 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_28%),linear-gradient(to_bottom,rgba(255,255,255,0.035),transparent_18%)]" />

        <button className="relative flex h-14 w-14 items-center justify-center rounded-[20px] border border-white/[0.1] bg-[linear-gradient(180deg,rgba(18,35,64,0.95),rgba(5,12,24,0.95))] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_45px_rgba(0,0,0,0.45)] transition hover:scale-[1.03] active:scale-[0.97]">
          <div className="absolute inset-0 rounded-[20px] bg-[radial-gradient(circle_at_50%_0%,rgba(125,211,252,0.2),transparent_55%)]" />
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 rotate-45 rounded-[9px] border-[3px] border-sky-300/90 shadow-[0_0_22px_rgba(125,211,252,0.55)]" />
            <div className="absolute inset-[7px] rotate-45 rounded-[4px] border-[2px] border-white/55" />
            <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_rgba(255,255,255,0.9)]" />
          </div>
        </button>

        <nav className="relative flex flex-1 flex-col items-center justify-center gap-4 text-white/45">
          {items.map(({ name, href, label, isActive }) => {
            const className = `group relative flex h-13 w-13 items-center justify-center rounded-[18px] border transition-all duration-300 hover:scale-[1.05] active:scale-[0.96] ${
              isActive
                ? "border-sky-300/35 bg-sky-300/[0.12] text-sky-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_28px_rgba(56,189,248,0.25)]"
                : "border-white/[0.045] bg-white/[0.025] text-white/42 hover:border-white/[0.1] hover:bg-white/[0.055] hover:text-white/80"
            }`;

            const content = (
              <>
                {isActive && (
                  <>
                    <span className="absolute -left-[18px] h-8 w-1 rounded-full bg-sky-300 shadow-[0_0_14px_rgba(125,211,252,0.9)] lg:-left-[22px]" />
                    <span className="absolute inset-0 rounded-[18px] bg-[radial-gradient(circle_at_50%_0%,rgba(125,211,252,0.18),transparent_65%)]" />
                  </>
                )}

                <span className="relative">
                  <Icon name={name} />
                </span>

                <span className="pointer-events-none absolute left-[calc(100%+14px)] z-50 rounded-xl border border-white/[0.08] bg-black/70 px-3 py-2 text-xs font-medium text-white/80 opacity-0 shadow-2xl shadow-black/40 backdrop-blur-xl transition group-hover:translate-x-1 group-hover:opacity-100">
                  {label}
                </span>
              </>
            );

            return href === "#" ? (
              <button
                key={name}
                aria-label={label}
                title={label}
                className={className}
                type="button"
              >
                {content}
              </button>
            ) : (
              <Link
                key={name}
                href={href}
                aria-label={label}
                title={label}
                aria-current={isActive ? "page" : undefined}
                className={className}
              >
                {content}
              </Link>
            );
          })}
        </nav>

        <div className="relative flex flex-col items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[16px] border border-emerald-300/[0.16] bg-emerald-400/[0.06]">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(74,222,128,0.9)]" />
          </div>

          <button className="flex h-13 w-13 items-center justify-center rounded-[18px] border border-white/[0.07] bg-white/[0.025] text-white/50 transition hover:scale-[1.05] hover:border-white/[0.12] hover:bg-white/[0.06] hover:text-white active:scale-[0.96]">
            <Icon name="help" />
          </button>
        </div>
      </aside>
      </>
  )
}

export default Sidebar
