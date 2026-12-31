// ভলিউম ও পার্টের নাম এখানে বদলান। parts অ্যারেতে নতুন নাম যোগ করলেই সাইডবারে আসবে।
const blank = (n: number) => Array.from({ length: n }, (_, i) => `Part ${String(i + 1).padStart(2, "0")}`);
export const volumes = [
  {
    title: "Volume 01: Basic Electronics ও Tools",
    parts: [
      "Part 01: Hardware Repairing পরিচিতি",
      "Part 02: Complete Repairing Tools & Equipment",
      "Part 03: Tools Operation, Selection & Maintenance",
      "Part 04: Basic Electricity & Electronics",
      ...blank(8).slice(4),
    ],
  },
  ...[2, 3, 4, 5, 6].map((n) => ({ title: `Volume 0${n}`, parts: blank(1) })),
];
