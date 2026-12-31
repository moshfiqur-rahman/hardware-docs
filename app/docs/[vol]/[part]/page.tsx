import { volumes } from "@/lib/nav";
import DocView from "./DocView";

export function generateStaticParams() {
  return volumes.flatMap((vol, i) =>
    vol.parts.map((_, j) => ({
      vol: String(i + 1),
      part: String(j + 1),
    })),
  );
}

export default async function Page({ params }: { params: Promise<{ vol: string; part: string }> }) {
  const p = await params;
  return <DocView v={Number(p.vol)} n={Number(p.part)} />;
}
