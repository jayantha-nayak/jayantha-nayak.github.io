"use client";

import Link from "next/link";
import { useTemplate } from "@/components/TemplateProvider";

export default function NotFound() {
  const { mode } = useTemplate();

  if (mode === "professional") {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#faf9f6] px-5 text-center text-stone-900">
        <p className="font-mono text-xs text-stone-500">404</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold">Page not found</h1>
        <p className="mt-2 text-sm text-stone-600">The requested route does not exist.</p>
        <Link href="/" className="mt-6 bg-stone-900 px-4 py-2 text-sm font-medium text-white">
          Return Home
        </Link>
      </main>
    );
  }

  return (
    <main className="dot-paper flex min-h-[70vh] flex-col items-center justify-center bg-[#ffffff] px-4 text-center text-[#141316]">
      <span className="font-hand text-3xl font-bold text-[#6b4fd8]">whoops — off the sketchbook</span>
      <h1 className="mt-2 font-display text-6xl font-bold">404</h1>
      <p className="mt-3 text-sm text-[#4a484f]">Nothing drawn at this route yet.</p>
      <Link
        href="/"
        className="sketch-pill mt-6 bg-[#141316] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#6b4fd8]"
      >
        Back to home &rarr;
      </Link>
    </main>
  );
}
