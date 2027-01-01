import type { Metadata } from "next";
import { partCategories, laptopParts } from "@/lib/laptopParts";
import PartsGallery from "./PartsGallery";

export const metadata: Metadata = {
  title: "Laptop-এর সম্পূর্ণ Parts পরিচিতি | Hardware Repairing Docs",
  description:
    "একটি ল্যাপটপের বড় থেকে ছোট প্রতিটি আসল পার্টসের হাই-রেজুলেশন ছবি ও বাংলা-ইংরেজি নাম।",
};

export default function LaptopPartsPage() {
  return <PartsGallery parts={laptopParts} categories={partCategories} />;
}
