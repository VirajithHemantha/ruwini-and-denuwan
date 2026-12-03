"use client";

import { Check, Copy, Link2, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { C, F, invitation as inv } from "../data";
import { displayName, greeting, inviteLink, inviteMessage, PREFIXES, type PrefixKey } from "../guest";

const field = "w-full rounded-lg px-4 py-3 text-base focus:outline-none focus-visible:ring-2";
const fieldStyle = { fontFamily: F.sans, background: "#fff", border: "1px solid rgba(199,162,75,0.45)", color: C.ink, ["--tw-ring-color" as string]: "rgba(74,97,81,0.35)" };
const labelCls = "mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.18em]";

type Result = { display: string; link: string; message: string };

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // clipboard API needs https; fall back for plain http (e.g. testing on a phone over Wi-Fi)
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

export default function AdminForm() {
  const [prefix, setPrefix] = useState<PrefixKey>("mr");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  // a link generated for different inputs would be wrong, so editing invalidates it
  const update = (fn: () => void) => {
    fn();
    setResult(null);
  };

  const generate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter the guest's name.");
    setError("");
    const display = displayName(prefix, name);
    const link = inviteLink(window.location.origin, prefix, name);
    setResult({ display, link, message: inviteMessage(display, link, inv.groom, inv.bride) });
  };

  const copy = async (text: string, msg: string) => {
    await copyText(text);
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2000);
  };

  const preview = name.trim() ? greeting(displayName(prefix, name)) : "";

  return (
    <main className="min-h-screen px-5 py-10 sm:py-16" style={{ background: C.bg, color: C.ink, fontFamily: F.sans }}>
      <div className="mx-auto max-w-xl">
        <header className="mb-8 text-center">
          <p className="text-[0.7rem] uppercase tracking-[0.3em]" style={{ color: C.gold }}>
            {inv.groom} &amp; {inv.bride}
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl" style={{ fontFamily: F.marcellus, color: C.green, letterSpacing: "0.04em" }}>
            Invitation Link Generator
          </h1>
        </header>

        <form onSubmit={generate} className="rounded-2xl p-6 sm:p-8" style={{ background: C.card, border: "1px solid rgba(199,162,75,0.35)", boxShadow: "0 24px 50px -36px rgba(70,40,30,0.45)" }}>
          <div className="grid gap-5 sm:grid-cols-[10rem_1fr]">
            <div>
              <label htmlFor="adm-prefix" className={labelCls} style={{ color: C.gold }}>
                Select prefix
              </label>
              <select id="adm-prefix" value={prefix} onChange={(e) => update(() => setPrefix(e.target.value as PrefixKey))} className={field} style={fieldStyle}>
                {PREFIXES.map((p) => (
                  <option key={p.key} value={p.key}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="adm-name" className={labelCls} style={{ color: C.gold }}>
                Guest name
              </label>
              <input
                id="adm-name"
                type="text"
                placeholder="e.g. Sanjaya"
                maxLength={80}
                autoComplete="off"
                value={name}
                onChange={(e) => update(() => setName(e.target.value))}
                className={field}
                style={fieldStyle}
              />
            </div>
          </div>

          {preview && (
            <p className="mt-5 rounded-lg px-4 py-3 text-center" style={{ background: "rgba(143,165,139,0.12)", fontFamily: F.body, fontSize: "1.15rem", color: C.green }}>
              {preview}
            </p>
          )}

          {error && (
            <p className="mt-4 text-sm" style={{ color: "#a0453a" }} role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.2em] transition-transform hover:-translate-y-0.5 active:scale-95"
            style={{ background: "linear-gradient(135deg,#587261,#3E5341)", color: C.cream }}
          >
            <Link2 className="h-4 w-4" aria-hidden /> Generate Link
          </button>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <CopyButton disabled={!result} onClick={() => result && copy(result.link, "Link copied!")} icon={<Copy className="h-4 w-4" aria-hidden />}>
              Copy Link Only
            </CopyButton>
            <CopyButton disabled={!result} onClick={() => result && copy(result.message, "Message copied!")} icon={<MessageCircle className="h-4 w-4" aria-hidden />}>
              Copy Full Message
            </CopyButton>
          </div>
        </form>

        {result && (
          <section className="mt-6 rounded-2xl p-6 sm:p-8" style={{ background: C.card, border: "1px solid rgba(199,162,75,0.35)" }} aria-live="polite">
            <h2 className={labelCls} style={{ color: C.gold }}>
              Generated link
            </h2>
            <a href={result.link} target="_blank" rel="noopener noreferrer" className="block break-all rounded-lg px-4 py-3 text-sm underline-offset-2 hover:underline" style={{ background: C.bg, color: C.green, border: "1px solid rgba(199,162,75,0.3)" }}>
              {result.link}
            </a>
            <h2 className={`${labelCls} mt-6`} style={{ color: C.gold }}>
              Message preview
            </h2>
            <pre className="whitespace-pre-wrap break-words rounded-lg px-4 py-4 text-[0.95rem] leading-relaxed" style={{ background: C.bg, fontFamily: F.body, border: "1px solid rgba(199,162,75,0.3)" }}>
              {result.message}
            </pre>
          </section>
        )}
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center" aria-live="polite">
        {toast && (
          <span className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm shadow-lg" style={{ background: C.green, color: C.cream }}>
            <Check className="h-4 w-4" aria-hidden /> {toast}
          </span>
        )}
      </div>
    </main>
  );
}

function CopyButton({ disabled, onClick, icon, children }: { disabled: boolean; onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 rounded-full py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
      style={{ border: `1px solid ${C.green}`, color: C.green, background: "transparent" }}
    >
      {icon} {children}
    </button>
  );
}
