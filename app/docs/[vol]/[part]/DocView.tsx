import fs from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import { volumes } from "@/lib/nav";
import Toc, { TocMobile } from "./Toc";

const slug = (s: string) => s.trim().replace(/\s+/g, "-");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const withBasePath = (url: string) =>
  url.startsWith("/") && !url.startsWith("//") && basePath && !url.startsWith(`${basePath}/`)
    ? `${basePath}${url}`
    : url;

export default async function DocView({ v, n }: { v: number; n: number }) {
  const title = volumes[v - 1]?.parts[n - 1];
  if (!title) notFound();
  const file = path.join(
    process.cwd(),
    "content",
    `volume-${String(v).padStart(2, "0")}`,
    `part-${String(n).padStart(2, "0")}.md`,
  );
  const md = await fs.readFile(file, "utf8").catch(() => "এই পার্টের লেখা এখনো যোগ করা হয়নি।");
  const tocItems = [...md.matchAll(/^## (.+)$/gm)].map((m) => {
    const label = m[1].trim();
    return { id: slug(label), label };
  });

  const nav = volumes.map((vol, i) => (
    <details key={i} open={i === v - 1} className="mb-4 last:mb-0">
      <summary className="cursor-pointer font-semibold text-[#e8e8e3] py-1 lg:py-0.5 hover:text-white transition-colors">
        {vol.title}
      </summary>
      <div className="border-l border-[#2a2a27] mt-1.5">
        {vol.parts.map((name, j) => (
          <Link key={j} href={`/docs/${i + 1}/${j + 1}`}
            className={`block pl-4 pr-2 py-2 lg:py-1.5 -ml-px border-l transition-colors ${i === v - 1 && j === n - 1 ? "text-[#6ea8fe] border-[#6ea8fe] bg-[#6ea8fe]/10 font-medium rounded-r" : "text-[#a1a19a] border-transparent hover:text-white"}`}>
            {name}
          </Link>
        ))}
      </div>
    </details>
  ));

  return (
    <div className="site-container pt-5 sm:pt-7 lg:pt-9 pb-[max(2.5rem,env(safe-area-inset-bottom))] grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[260px_minmax(0,1fr)_220px] xl:gap-10 2xl:grid-cols-[290px_minmax(0,1fr)_250px] 2xl:gap-12 min-[1920px]:grid-cols-[320px_minmax(0,1fr)_270px] min-[1920px]:gap-14 min-[2560px]:grid-cols-[380px_minmax(0,1fr)_320px] min-[2560px]:gap-16">
      <aside
        aria-label="ডকুমেন্টেশন সূচিপত্র"
        className="hidden lg:block sticky top-[calc(var(--header-h)+1.5rem)] self-start max-h-[calc(100dvh-var(--header-h)-3rem)] overflow-y-auto overscroll-contain sidebar-scroll pr-2 text-[0.95rem] min-[1920px]:text-[0.98rem] leading-snug"
      >
        {nav}
      </aside>

      <main className="min-w-0 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 items-start gap-3 mb-6 xl:hidden">
          <details className="mobile-panel lg:hidden border border-[#2a2a27] bg-[#161614] rounded-lg px-4 py-3 text-[0.95rem]">
            <summary className="font-semibold text-[#e8e8e3] select-none">সূচিপত্র</summary>
            <div className="mt-3 pt-2 border-t border-[#2a2a27] max-h-[55dvh] overflow-y-auto overscroll-contain sidebar-scroll">
              {nav}
            </div>
          </details>
          <TocMobile items={tocItems} />
        </div>

        <article className="doc">
          <div className="text-[#6ea8fe] font-semibold text-[0.95em] mb-1">{volumes[v - 1].title}</div>
          <h1>{title}</h1>
          <Markdown remarkPlugins={[gfm]} components={{
            h2: ({ children }) => <h2 id={slug(String(children))}>{children}</h2>,
            table: ({ children }) => <div className="table"><table>{children}</table></div>,
            a: ({ href, children }) => {
              const url = href ?? "";
              if (url.startsWith("/docs/")) {
                return <Link href={url}>{children}</Link>;
              }
              return <a href={withBasePath(url)}>{children}</a>;
            },
            // ![বর্ণনা]() দিলে খালি বক্স, ![বর্ণনা](/images/x.jpg) দিলে ছবি
            img: ({ src, alt }) => src
              ? (
                <span className="block my-5 sm:my-6">
                  <img
                    src={withBasePath(String(src))}
                    alt={alt ?? ""}
                    loading="lazy"
                    className="mx-auto h-auto w-auto max-w-full max-h-[65svh] sm:max-h-[500px] lg:max-h-[540px] min-[1920px]:max-h-[680px] min-[2560px]:max-h-[820px] rounded-lg border border-[#2a2a27]"
                  />
                  {alt && (
                    <span className="mt-2 block text-center text-[0.82em] leading-snug text-[#a1a19a] px-2">
                      {alt}
                    </span>
                  )}
                </span>
              )
              : <span className="flex h-44 sm:h-60 md:h-72 items-center justify-center rounded-lg border-2 border-dashed border-[#3a3a36] text-[#a1a19a] text-center px-4 my-4">ছবি: {alt}</span>,
          }}>{md}</Markdown>
        </article>
      </main>

      <Toc items={tocItems} />
    </div>
  );
}
