"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { LaptopPart, PartCategory } from "@/lib/laptopParts";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const withBasePath = (url: string) =>
  url.startsWith("/") && !url.startsWith("//") && basePath && !url.startsWith(`${basePath}/`)
    ? `${basePath}${url}`
    : url;

interface Props {
  parts: LaptopPart[];
  categories: PartCategory[];
}

export default function PartsGallery({ parts, categories }: Props) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return parts.filter((part) => {
      if (activeCategory !== "all" && part.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        part.name.toLowerCase().includes(q) ||
        part.bn.toLowerCase().includes(q) ||
        part.note.toLowerCase().includes(q) ||
        (part.tag?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [parts, query, activeCategory]);

  const grouped = useMemo(() => {
    const map = new Map<string, LaptopPart[]>();
    for (const part of filtered) {
      const list = map.get(part.category) ?? [];
      list.push(part);
      map.set(part.category, list);
    }
    return categories
      .filter((c) => map.has(c.id))
      .map((c) => ({ ...c, items: map.get(c.id)! }));
  }, [filtered, categories]);

  const selected = selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  useEffect(() => {
    setZoomed(false);
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((i) => (i === null ? null : (i + 1) % filtered.length));
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((i) =>
          i === null ? null : (i - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, filtered.length]);

  const openPart = (part: LaptopPart) => {
    const idx = filtered.findIndex((p) => p.id === part.id);
    if (idx !== -1) {
      setZoomed(false);
      setSelectedIndex(idx);
    }
  };

  return (
    <div
      className="site-container font-sans pt-6 sm:pt-8 pb-[max(3.5rem,env(safe-area-inset-bottom))]"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      {/* Breadcrumb / Back navigation */}
      <div className="mb-5">
        <Link
          href="/docs/1/1"
          className="inline-flex items-center gap-2 text-[0.98rem] text-[#6ea8fe] hover:text-[#9ec5fe] transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>Part 01: Hardware Repairing পরিচিতি-তে ফিরে যান</span>
        </Link>
      </div>

      {/* Hero Header */}
      <header className="mb-7 sm:mb-9 border-b border-[#2a2a27] pb-6 sm:pb-8">
        <div className="text-[#6ea8fe] font-semibold text-[0.95rem] tracking-wide uppercase mb-1.5">
          Visual Hardware Reference
        </div>
        <h1 className="text-[clamp(1.65rem,1.2rem+1.5vw,2.55rem)] font-bold leading-tight text-[#f0f0eb] mb-3">
          একটি Laptop-এর সম্পূর্ণ Parts পরিচিতি
        </h1>
        <p className="text-[#d2d2ca] max-w-[76ch] text-[1.02rem] sm:text-[1.08rem] leading-[1.78]">
          বাইরের বডি ও ডিসপ্লে থেকে শুরু করে মাদারবোর্ড, কুলিং সিস্টেম, ব্যাটারি, পোর্ট, ইন্টারনাল কেবল এবং একদম ছোট ছোট ইলেকট্রনিক কম্পোনেন্ট - যেমন Resistor, Capacitor, MOSFET, Diode, Transistor, Inductor/Coil, Fuse, Crystal Oscillator, Voltage Regulator, Switch ও সকল IC - প্রতিটি আসল পার্টসের HD ছবি ও নাম এক জায়গায়। যেকোনো ছবিতে ক্লিক করলে বড় করে দেখা যাবে।
        </p>

        <div className="mt-4 flex flex-wrap gap-2.5 text-[0.92rem]">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#181816] border border-[#2a2a27] px-3.5 py-1.5 text-[#e8e8e3]">
            <span className="h-2 w-2 rounded-full bg-[#6ea8fe]" aria-hidden="true" />
            মোট {parts.length}টি Real Parts
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#181816] border border-[#2a2a27] px-3.5 py-1.5 text-[#e8e8e3]">
            <span className="h-2 w-2 rounded-full bg-[#0552ff]" aria-hidden="true" />
            {categories.length}টি Category
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#181816] border border-[#2a2a27] px-3.5 py-1.5 text-[#c8c8c1]">
            ছবিতে ক্লিক করে বড় করে দেখুন
          </span>
        </div>
      </header>

      {/* Search & Category Filter Controls */}
      <section
        aria-label="খুঁজুন ও ক্যাটাগরি ফিল্টার"
        className="mb-9 rounded-xl bg-[#181816] border border-[#2a2a27] p-4 sm:p-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
          <div className="relative flex-1">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8d8d86]"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(null);
              }}
              placeholder="Part খুঁজুন (যেমন: RAM, SSD, Resistor, MOSFET, Diode, ব্যাটারি)..."
              className="w-full rounded-lg bg-[#11110f] border border-[#2a2a27] pl-11 pr-4 py-2.5 text-[1rem] text-[#f0f0eb] placeholder:text-[#84847d] focus:outline-none focus:border-[#6ea8fe]"
            />
          </div>
          <div className="text-[0.95rem] text-[#c8c8c1] shrink-0 px-1">
            দেখানো হচ্ছে: <strong className="text-[#f0f0eb]">{filtered.length}</strong> / {parts.length}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setSelectedIndex(null);
            }}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[0.9rem] font-medium border transition-colors ${
              activeCategory === "all"
                ? "bg-[#6ea8fe]/15 border-[#6ea8fe] text-[#9ec5fe]"
                : "bg-[#11110f] border-[#2a2a27] text-[#c8c8c1] hover:text-white hover:border-[#44443f]"
            }`}
          >
            সব পার্টস ({parts.length})
          </button>
          {categories.map((cat) => {
            const count = parts.filter((p) => p.category === cat.id).length;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSelectedIndex(null);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[0.9rem] font-medium border transition-colors ${
                  active
                    ? "bg-[#6ea8fe]/15 border-[#6ea8fe] text-[#9ec5fe]"
                    : "bg-[#11110f] border-[#2a2a27] text-[#c8c8c1] hover:text-white hover:border-[#44443f]"
                }`}
              >
                {cat.bn} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Empty Search Result */}
      {grouped.length === 0 && (
        <div className="rounded-xl bg-[#181816] border border-[#2a2a27] py-14 px-6 text-center">
          <p className="text-[#f0f0eb] text-[1.1rem] font-medium mb-1.5">কোনো পার্ট পাওয়া যায়নি</p>
          <p className="text-[#c8c8c1] text-[0.98rem] mb-4">
            অন্য কোনো নাম দিয়ে খুঁজুন অথবা ফিল্টার রিসেট করুন।
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
            }}
            className="cursor-pointer rounded-lg bg-[#6ea8fe]/15 border border-[#6ea8fe] px-4 py-2 text-[0.95rem] font-medium text-[#9ec5fe] hover:bg-[#6ea8fe]/25 transition-colors"
          >
            সব পার্টস দেখান
          </button>
        </div>
      )}

      {/* Categorized Sections */}
      <div className="space-y-14">
        {grouped.map((group) => (
          <section key={group.id} id={group.id} aria-labelledby={`heading-${group.id}`}>
            <div className="mb-5 pb-3 border-b border-[#2a2a27] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
              <div>
                <h2
                  id={`heading-${group.id}`}
                  className="text-[clamp(1.28rem,1.08rem+0.6vw,1.65rem)] font-semibold text-[#f0f0eb] leading-snug"
                >
                  {group.title}
                </h2>
                <p className="text-[0.98rem] text-[#c8c8c1] mt-1 leading-relaxed">
                  {group.description}
                </p>
              </div>
              <span className="text-[0.92rem] text-[#6ea8fe] font-medium shrink-0">
                {group.items.length}টি Part
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 sm:gap-6">
              {group.items.map((part) => (
                <figure
                  key={part.id}
                  onClick={() => openPart(part)}
                  className="group cursor-pointer flex flex-col rounded-xl bg-[#181816] border border-[#2a2a27] overflow-hidden hover:border-[#6ea8fe]/80 transition-colors"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openPart(part);
                    }}
                    aria-label={`${part.name} বড় করে দেখুন`}
                    className={`relative block w-full aspect-[4/3] overflow-hidden cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-[#6ea8fe] ${
                      part.lightBg ? "bg-white p-3" : "bg-[#141412]"
                    }`}
                  >
                    <img
                      src={withBasePath(`/images/laptop-parts/${part.image}`)}
                      alt={`${part.name} - ${part.bn}`}
                      loading="lazy"
                      className={`pointer-events-none h-full w-full transition-transform duration-300 group-hover:scale-[1.04] ${
                        part.lightBg ? "object-contain" : "object-cover"
                      }`}
                    />
                    {part.tag && (
                      <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 rounded-md bg-[#11110f]/90 border border-[#2a2a27] px-2.5 py-0.5 text-[0.78rem] sm:text-[0.82rem] font-medium text-[#f0f0eb] backdrop-blur-sm">
                        {part.tag}
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#11110f]/80 border border-[#3a3a35] text-[#e8e8e3] opacity-80 group-hover:opacity-100 group-hover:border-[#6ea8fe] group-hover:text-[#9ec5fe] transition-all backdrop-blur-sm"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        <line x1="11" y1="8" x2="11" y2="14" />
                        <line x1="8" y1="11" x2="14" y2="11" />
                      </svg>
                    </span>
                  </button>

                  <figcaption className="flex flex-1 flex-col p-4 sm:p-5 border-t border-[#2a2a27]">
                    <div className="font-semibold text-[1.08rem] sm:text-[1.15rem] leading-snug text-[#f0f0eb]">
                      {part.name}
                    </div>
                    <div className="text-[0.98rem] sm:text-[1.03rem] font-medium text-[#6ea8fe] mt-1 leading-snug">
                      {part.bn}
                    </div>
                    <p className="text-[0.92rem] sm:text-[0.96rem] text-[#d2d2ca] mt-2.5 leading-[1.68]">
                      {part.note}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Bottom Return Link */}
      <div className="mt-14 pt-6 border-t border-[#2a2a27] flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/docs/1/1"
          className="inline-flex items-center gap-2 rounded-lg bg-[#181816] border border-[#2a2a27] px-4 py-2.5 text-[0.98rem] font-medium text-[#6ea8fe] hover:border-[#6ea8fe] hover:text-[#9ec5fe] transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>Part 01: Hardware Repairing পরিচিতি-তে ফিরে যান</span>
        </Link>
        <p className="text-[0.9rem] text-[#a1a19a]">
          সকল ছবি বাস্তব হার্ডওয়্যার মেরামত ও ইলেকট্রনিক্স ক্যাটালগ (iFixit, Adafruit, SparkFun) থেকে সংগৃহীত।
        </p>
      </div>

      {/* Lightbox Modal (Large Full View + Zoom Toggle) */}
      {selected && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-5 bg-black/90 backdrop-blur-sm"
          style={{ fontFamily: "var(--font-sans)" }}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex flex-col w-[min(96vw,1380px)] max-h-[94svh] rounded-2xl bg-[#181816] border border-[#2a2a27] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#2a2a27] shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[1.15rem] sm:text-[1.35rem] font-semibold text-[#f0f0eb] leading-snug">
                    {selected.name}
                  </h3>
                  {selected.tag && (
                    <span className="rounded-md bg-[#11110f] border border-[#2a2a27] px-2.5 py-0.5 text-[0.82rem] font-medium text-[#6ea8fe]">
                      {selected.tag}
                    </span>
                  )}
                </div>
                <p className="text-[0.98rem] sm:text-[1.05rem] text-[#6ea8fe] mt-0.5">
                  {selected.bn}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="cursor-pointer rounded-lg bg-[#11110f] border border-[#2a2a27] px-3 py-1.5 text-[0.88rem] font-medium text-[#e8e8e3] hover:border-[#6ea8fe] hover:text-[#9ec5fe] transition-colors"
                >
                  {zoomed ? "স্বাভাবিক (Fit)" : "জুম (+)"}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="বন্ধ করুন"
                  className="cursor-pointer inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#c8c8c1] hover:bg-[#252521] hover:text-white transition-colors"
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
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Large Image Canvas */}
            <div
              onClick={() => setZoomed((z) => !z)}
              className={`flex-1 min-h-0 flex items-center justify-center overflow-auto p-3 sm:p-5 ${
                zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
              } ${selected.lightBg ? "bg-white" : "bg-[#11110f]"}`}
              style={{ height: "min(70svh, 740px)" }}
            >
              <img
                src={withBasePath(`/images/laptop-parts/${selected.image}`)}
                alt={`${selected.name} - ${selected.bn}`}
                className={
                  zoomed
                    ? "max-w-none w-[160%] sm:w-[135%] h-auto rounded select-none"
                    : "w-full h-full max-h-[68svh] object-contain rounded select-none"
                }
              />
            </div>

            {/* Footer */}
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-t border-[#2a2a27] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <p className="text-[0.96rem] sm:text-[1.02rem] text-[#d2d2ca] leading-relaxed">
                {selected.note}
              </p>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + filtered.length) % filtered.length)
                  }
                  className="cursor-pointer rounded-lg bg-[#11110f] border border-[#2a2a27] px-3.5 py-2 text-[0.92rem] text-[#e8e8e3] hover:border-[#6ea8fe] transition-colors"
                >
                  ← আগেরটি
                </button>
                <span className="text-[0.92rem] text-[#a1a19a] tabular-nums min-w-[4.5ch] text-center">
                  {selectedIndex + 1}/{filtered.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % filtered.length)}
                  className="cursor-pointer rounded-lg bg-[#11110f] border border-[#2a2a27] px-3.5 py-2 text-[0.92rem] text-[#e8e8e3] hover:border-[#6ea8fe] transition-colors"
                >
                  পরেরটি →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
