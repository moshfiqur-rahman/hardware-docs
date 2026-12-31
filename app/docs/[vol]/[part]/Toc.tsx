"use client";

import { useEffect, useRef, useState } from "react";

export type TocItem = { id: string; label: string };

export function TocMobile({ items }: { items: TocItem[] }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  if (items.length === 0) return null;

  return (
    <details
      ref={detailsRef}
      className="mobile-panel xl:hidden border border-[#2a2a27] bg-[#161614] rounded-lg px-4 py-3 text-[0.95rem]"
    >
      <summary className="font-semibold text-[#e8e8e3] select-none">এই পেজে</summary>
      <nav
        aria-label="এই পেজের সূচিপত্র"
        className="mt-3 pt-2 border-t border-[#2a2a27] max-h-[55dvh] overflow-y-auto overscroll-contain sidebar-scroll"
      >
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => {
              if (detailsRef.current) detailsRef.current.open = false;
            }}
            className="block py-2 pl-3 border-l border-[#2a2a27] text-[#b5b5ae] hover:text-white hover:border-[#6ea8fe] transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </details>
  );
}

export default function Toc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const containerRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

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
      const triggerLine = headerHeight + 56;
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
