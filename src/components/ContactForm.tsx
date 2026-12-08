"use client";

import { useState } from "react";
import { Mail, Send, CheckCircle2, Copy, Check } from "lucide-react";
import { portfolioData, type TemplateMode } from "@/data/portfolio";

export function ContactForm({ variant = "creative" }: { variant?: TemplateMode }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus("sending");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${portfolioData.personal.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `Portfolio message from ${name.trim()}`,
        }),
      });
      if (res.ok) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const mailtoFallback = `mailto:${portfolioData.personal.email}?subject=${encodeURIComponent(
    `Message from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)}`;

  const boxClass =
    variant === "professional"
      ? "border border-stone-300 bg-stone-50 p-6 text-stone-900"
      : variant === "matrix"
        ? "border border-[#00ff41]/45 bg-black/85 p-6 text-[#bbf7d0]"
        : variant === "space"
          ? "rounded-2xl border border-indigo-400/30 bg-[#080b1f]/85 p-6 text-slate-200 backdrop-blur-md"
          : variant === "nature"
            ? "rounded-3xl border border-[#2f6f44]/25 bg-white/90 p-6 text-[#173324]"
            : variant === "brutalist"
              ? "border-2 border-[#111111] bg-white p-6 text-[#111111] shadow-[6px_6px_0_#111111]"
              : variant === "terminal"
                ? "border border-[#30363d] bg-[#0d1117] p-6 text-[#c9d1d9]"
                : variant === "retro"
                  ? "border-2 border-b-[#fff] border-l-[#808080] border-r-[#fff] border-t-[#808080] bg-white p-5 text-black"
                  : "sketch-box border-[1.5px] border-[#141316] bg-[#f6f5f2] p-6 text-[#141316]";

  const btnStyle =
    variant === "matrix"
      ? "bg-[#00ff41] text-black font-bold hover:brightness-110"
      : variant === "space"
        ? "bg-indigo-500 text-white rounded-full hover:bg-indigo-400"
        : variant === "nature"
          ? "bg-[#173324] text-white rounded-full hover:bg-[#2f6f44]"
          : variant === "brutalist"
            ? "border-2 border-[#111111] bg-[#ff3b1d] text-white font-bold hover:translate-x-[-1px] hover:translate-y-[-1px]"
            : variant === "terminal"
              ? "border border-[#3fb950] bg-[#3fb950] text-black font-bold"
              : variant === "retro"
                ? "border-2 border-b-[#000] border-l-[#fff] border-r-[#000] border-t-[#fff] bg-[#c0c0c0] text-black font-bold"
                : variant === "professional"
                  ? "bg-stone-900 text-white hover:bg-stone-800"
                  : "sketch-pill bg-[#6b4fd8] text-white hover:opacity-95";

  return (
    <div className={boxClass}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs opacity-75">DIRECT MESSAGE</p>
          <h3 className="mt-0.5 text-xl font-bold">Send a Message</h3>
        </div>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 border border-current/25 px-2.5 py-1 font-mono text-[11px] opacity-85 transition-opacity hover:opacity-100"
          title="Copy email address"
        >
          {copiedEmail ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
          <span>{copiedEmail ? "Copied!" : portfolioData.personal.email}</span>
        </button>
      </div>

      {status === "sent" ? (
        <div className="mt-5 space-y-3 border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            <span>Message sent! Thanks for reaching out.</span>
          </div>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="border border-current/25 px-3 py-1 font-mono text-[11px] hover:opacity-80"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <input
              type="text"
              required
              placeholder="Your name *"
              aria-label="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-current/25 bg-transparent px-3 py-2.5 outline-none transition-colors focus:border-current"
            />
            <input
              type="email"
              required
              placeholder="Your email *"
              aria-label="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-current/25 bg-transparent px-3 py-2.5 outline-none transition-colors focus:border-current"
            />
          </div>
          <textarea
            rows={3}
            required
            placeholder="Write your message..."
            aria-label="Your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border border-current/25 bg-transparent px-3 py-2.5 outline-none transition-colors focus:border-current"
          />
          {status === "error" && (
            <p className="text-[11px] text-amber-500">
              Could not submit inline — use the Email App button below to send directly.
            </p>
          )}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="submit"
              disabled={status === "sending"}
              className={`inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs transition-all disabled:opacity-60 ${btnStyle}`}
            >
              <Send className="h-3.5 w-3.5" />
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
            <a
              href={mailtoFallback}
              className="inline-flex items-center gap-1.5 border border-current/25 px-3.5 py-2 font-mono text-xs opacity-85 transition-opacity hover:opacity-100"
            >
              <Mail className="h-3.5 w-3.5" />
              Email App
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
