"use client";

import { useEffect, useRef, useState } from "react";

export type TocItem = { id: string; label: string };

function useActiveHeading(items: TocItem[]) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) {
      setActiveId("");
      return;
    }

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 20;

      if (atBottom) {
        setActiveId(items[items.length - 1].id);
        return;
      }

      const header = document.querySelector("header");
      const headerHeight = header ? header.getBoundingClientRect().height : 72;
      const mobileTocBar = document.querySelector("[data-mobile-toc-bar]");
      const mobileTocHeight =
        mobileTocBar instanceof HTMLElement
          ? mobileTocBar.getBoundingClientRect().height
          : 0;
      const triggerLine = headerHeight + mobileTocHeight + 52;
      let current = items[0].id;

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= triggerLine) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [items]);

  return [activeId, setActiveId] as const;
}

export function TocMobile({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useActiveHeading(items);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const mql = window.matchMedia("(min-width: 1280px)");
    const onBreakpointChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    mql.addEventListener("change", onBreakpointChange);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      mql.removeEventListener("change", onBreakpointChange);
    };
  }, [open]);

  if (items.length === 0) return null;

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <div
      ref={wrapperRef}
      data-mobile-toc-bar
      className="xl:hidden sticky top-[var(--header-h)] z-20 border-b border-[#2a2a27] bg-[#11110f]/95 backdrop-blur-sm"
    >
      <div className="site-container">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-toc-dropdown"
          className="flex h-[var(--toc-bar-h)] w-full items-center justify-between gap-3 text-left text-[0.88rem] leading-none"
        >
          <span className="flex min-w-0 items-center gap-2">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 text-[#a1a19a]"
            >
              <line x1="8" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="8" y1="18" x2="21" y2="18" />
              <line x1="3" y1="6" x2="3.01" y2="6" />
              <line x1="3" y1="12" x2="3.01" y2="12" />
              <line x1="3" y1="18" x2="3.01" y2="18" />
            </svg>
            <span className="shrink-0 font-medium text-[#e8e8e3]">এই পেজে</span>
            {activeItem && (
              <>
                <span className="shrink-0 text-[#4a4a44]" aria-hidden="true">
                  /
                </span>
                <span className="truncate text-[#a1a19a]">{activeItem.label}</span>
              </>
            )}
          </span>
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
            className={`shrink-0 text-[#a1a19a] transition-transform duration-200 motion-reduce:transition-none ${
              open ? "rotate-180 text-[#6ea8fe]" : ""
            }`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>

      {/* Floating overlay panel — never pushes page content down */}
      <div
        id="mobile-toc-dropdown"
        aria-hidden={!open}
        className={`absolute left-0 right-0 top-full border-b border-[#2a2a27] bg-[#161614] shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-[opacity,transform,visibility] duration-200 ease-out origin-top motion-reduce:transition-none ${
          open
            ? "visible pointer-events-auto opacity-100 translate-y-0"
            : "invisible pointer-events-none opacity-0 -translate-y-1.5"
        }`}
      >
        <nav
          aria-label="এই পেজের সূচিপত্র"
          className="site-container max-h-[min(58dvh,24rem)] overflow-y-auto overscroll-contain sidebar-scroll py-2.5 text-[0.92rem] leading-snug"
        >
          <div className="border-l border-[#2a2a27]">
            {items.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  onClick={() => {
                    setActiveId(item.id);
                    setOpen(false);
                  }}
                  className={`block py-2 pl-3.5 pr-3 -ml-px border-l rounded-r transition-colors ${
                    active
                      ? "text-[#6ea8fe] border-[#6ea8fe] bg-[#6ea8fe]/10 font-medium"
                      : "text-[#b5b5ae] border-transparent hover:text-white hover:bg-[#1f1f1c]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}

export default function Toc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useActiveHeading(items);
  const containerRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  useEffect(() => {
    const container = containerRef.current;
    const link = linkRefs.current.get(activeId);
    if (!container || !link) return;

    const top = link.offsetTop;
    const bottom = top + link.offsetHeight;
    if (top < container.scrollTop) {
      container.scrollTop = top;
    } else if (bottom > container.scrollTop + container.clientHeight) {
      container.scrollTop = bottom - container.clientHeight;
    }
  }, [activeId]);

  if (items.length === 0) return null;

  return (
    <aside
      ref={containerRef}
      className="hidden xl:block sticky top-[calc(var(--header-h)+1.5rem)] self-start max-h-[calc(100dvh-var(--header-h)-3rem)] overflow-y-auto overscroll-contain sidebar-scroll pr-2 text-[0.92rem] min-[1920px]:text-[0.96rem] leading-snug"
    >
      <div className="text-[#a1a19a] font-medium mb-3">এই পেজে</div>
      <nav aria-label="এই পেজের সূচিপত্র" className="border-l border-[#2a2a27]">
        {items.map((item) => {
          const active = activeId === item.id;
          return (
            <a
              key={item.id}
              ref={(el) => {
                if (el) linkRefs.current.set(item.id, el);
                else linkRefs.current.delete(item.id);
              }}
              href={`#${item.id}`}
              aria-current={active ? "location" : undefined}
              onClick={() => setActiveId(item.id)}
              className={`block py-1.5 pl-3 pr-2 -ml-px border-l transition-colors ${
                active
                  ? "text-[#6ea8fe] border-[#6ea8fe] bg-[#6ea8fe]/10 font-medium rounded-r"
                  : "text-[#a1a19a] border-transparent hover:text-white"
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
