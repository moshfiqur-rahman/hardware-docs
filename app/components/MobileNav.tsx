"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { volumes } from "@/lib/nav";

function parseRoute(pathname: string): { v: number; n: number } {
  const match = pathname.match(/^\/docs\/(\d+)\/(\d+)\/?$/);
  if (match) {
    return { v: Number(match[1]), n: Number(match[2]) };
  }
  return { v: 1, n: 1 };
}

export default function MobileHeader() {
  const pathname = usePathname();
  const { v, n } = parseRoute(pathname);
  const [open, setOpen] = useState(false);
  const [expandedVols, setExpandedVols] = useState<Record<number, boolean>>(() => ({
    [v - 1]: true,
  }));

  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  // Ensure the active volume is expanded and close drawer on route change
  useEffect(() => {
    setExpandedVols((prev) => ({ ...prev, [v - 1]: true }));
    setOpen(false);
  }, [pathname, v]);

  // Body scroll lock, Escape handling, desktop resize auto-close, and focus management
  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        triggerRef.current?.focus();
      }
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const raf = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const mql = window.matchMedia("(min-width: 1024px)");
    const onBreakpointChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    mql.addEventListener("change", onBreakpointChange);

    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      mql.removeEventListener("change", onBreakpointChange);
    };
  }, [open]);

  const toggleVolume = (index: number) => {
    setExpandedVols((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <>
      <header className="site-header sticky top-0 z-30 bg-[#11110f]/95 backdrop-blur-sm border-b border-[#2a2a27]">
        <div className="site-container flex items-center min-h-[var(--header-h)]">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="সূচিপত্র মেনু খুলুন"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden -ml-2 mr-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#d4d4ce] hover:bg-[#1e1e1b] hover:text-white transition-colors"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          </button>

          <Link
            href="/docs/1/1"
            className="inline-flex items-center gap-1.5 font-semibold tracking-tight text-[clamp(1.2rem,1rem+0.6vw,1.65rem)] min-[1920px]:text-[1.8rem] min-[2560px]:text-[2.1rem] text-[#e8e8e3] hover:text-white transition-colors"
          >
            Hardware <span className="text-[#a1a19a]">Docs</span>
          </Link>
        </div>
      </header>

      {/* Sibling of <header> so fixed positioning is never trapped by backdrop-blur-sm */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-[visibility] duration-200 motion-reduce:transition-none ${
          open ? "visible pointer-events-auto" : "invisible pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity duration-200 ease-out motion-reduce:transition-none ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Slide-over Drawer Panel */}
        <aside
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="ডকুমেন্টেশন সূচিপত্র"
          className={`absolute inset-y-0 left-0 flex w-[min(320px,86vw)] flex-col bg-[#141412] border-r border-[#2a2a27] shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
          style={{
            paddingTop: "env(safe-area-inset-top)",
            paddingBottom: "env(safe-area-inset-bottom)",
            paddingLeft: "env(safe-area-inset-left)",
          }}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[#2a2a27] px-4 min-h-[var(--header-h)] shrink-0">
            <div className="min-w-0 font-semibold tracking-tight text-[1.08rem] text-[#e8e8e3] truncate">
              সূচিপত্র
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="মেনু বন্ধ করুন"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#a1a19a] hover:bg-[#22221f] hover:text-white transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Drawer Scrollable Navigation */}
          <nav
            aria-label="ডকুমেন্টেশন অধ্যায় তালিকা"
            className="flex-1 overflow-y-auto overscroll-contain sidebar-scroll px-4 py-4 text-[0.94rem] leading-snug"
          >
            {volumes.map((vol, i) => {
              const isExpanded = !!expandedVols[i];
              return (
                <div key={i} className="mb-4 last:mb-0">
                  <button
                    type="button"
                    onClick={() => toggleVolume(i)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-start justify-between gap-2 py-1.5 text-left font-semibold text-[#e8e8e3] hover:text-white transition-colors rounded"
                  >
                    <span>{vol.title}</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={`mt-1 shrink-0 text-[#a1a19a] transition-transform duration-200 motion-reduce:transition-none ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  {isExpanded && (
                    <div className="border-l border-[#2a2a27] mt-1.5 ml-1">
                      {vol.parts.map((name, j) => {
                        const active = i === v - 1 && j === n - 1;
                        return (
                          <Link
                            key={j}
                            href={`/docs/${i + 1}/${j + 1}`}
                            aria-current={active ? "page" : undefined}
                            onClick={() => setOpen(false)}
                            className={`block pl-3.5 pr-2.5 py-2.5 -ml-px border-l rounded-r transition-colors ${
                              active
                                ? "text-[#6ea8fe] border-[#6ea8fe] bg-[#6ea8fe]/10 font-medium"
                                : "text-[#b5b5ae] border-transparent hover:text-white hover:bg-[#1d1d1a]"
                            }`}
                          >
                            {name}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>
      </div>
    </>
  );
}
