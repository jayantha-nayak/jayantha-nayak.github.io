"use client";

import Link from "next/link";
import { useTemplate } from "@/components/TemplateProvider";

export default function NotFound() {
  const { mode } = useTemplate();

  if (mode === "professional") {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#fafaf8] px-5 text-center text-stone-900">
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
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#0c0d0e] px-4 text-center font-mono text-zinc-100">
      <pre className="text-xs text-lime-400">
{`  _  _    ___  _  _
 | || |  / _ \\| || |
 | || |_| | | | || |_
 |__   _| | | |__   _|
    | | | |_| |  | |
    |_|  \\___/   |_|`}
      </pre>
      <p className="mt-4 text-sm text-zinc-300">zsh: route not found. Maybe you meant ~/projects?</p>
      <Link
        href="/"
        className="mt-6 border-2 border-lime-400 bg-lime-400 px-4 py-2 text-xs font-bold text-zinc-950"
      >
        cd ~/home &rarr;
      </Link>
    </main>
  );
}
