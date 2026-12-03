"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Send } from "lucide-react";
import { useState } from "react";
import { C, F } from "../data";
import type { Guest } from "../guest";
import { sendToSheet } from "../sheets";
import { SectionTitle } from "./ui";

const label = "text-[0.68rem] uppercase tracking-[0.18em]";
const border = "1px solid rgba(199, 162, 75, 0.45)";
const MAX = 500;

// Wishes go privately to the couple's Google Sheet; they are never listed on the invitation.
export default function Wishes({ guest }: { guest?: Guest }) {
  const [name, setName] = useState(guest?.name ?? "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return setError("Please write a few words for the couple.");
    setError("");
    setSending(true);
    try {
      await sendToSheet({ type: "wish", name: name.trim(), message: message.trim() });
      setSent(true);
    } catch {
      setError("Sorry, we couldn't send your wish. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="wishes" className="mx-auto max-w-6xl px-6 py-16 sm:px-7 sm:py-24">
      <SectionTitle eyebrow="Leave a note" first="YOUR" accent="WISHES" />
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-xl rounded-[22px] px-6 py-9 text-left sm:px-10"
        style={{ background: C.card, border: "1px solid rgba(199, 162, 75, 0.35)", boxShadow: "0 30px 60px -40px rgba(70,40,30,0.4)" }}
      >
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-3 py-4 text-center">
              <Heart className="h-9 w-9 fill-current" style={{ color: C.gold }} aria-hidden />
              <p style={{ fontFamily: F.script, color: C.green, fontSize: "2.2rem", lineHeight: 1 }}>Thank you{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""}</p>
              <p style={{ color: C.muted }}>Your wishes have been sent to the couple with love.</p>
            </motion.div>
          ) : (
            <motion.div key="form" exit={{ opacity: 0 }}>
              <p className="mb-6 text-center" style={{ color: C.muted }}>
                Share a blessing or a few kind words. Only the couple will see your message.
              </p>
              <div className="mb-5 flex flex-col gap-1.5">
                <label htmlFor="lv-wish-name" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                  Your name
                </label>
                <input
                  id="lv-wish-name"
                  type="text"
                  required
                  maxLength={80}
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 focus:outline-none"
                  style={{ fontFamily: F.body, background: C.bg, border, borderRadius: 10, color: C.ink }}
                />
              </div>
              <div className="mb-5 flex flex-col gap-1.5">
                <label htmlFor="lv-wish-msg" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                  Your wishes
                </label>
                <textarea
                  id="lv-wish-msg"
                  rows={4}
                  maxLength={MAX}
                  placeholder="Wishing you a lifetime of love and happiness…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full resize-y px-4 py-3 focus:outline-none"
                  style={{ fontFamily: F.body, background: C.bg, border, borderRadius: 10, color: C.ink }}
                />
                <span className="self-end text-xs" style={{ fontFamily: F.sans, color: C.muted }}>
                  {message.length}/{MAX}
                </span>
              </div>

              {error && (
                <p className="mb-4 text-center text-sm" style={{ color: "#a0453a" }} role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-[0.8rem] font-semibold uppercase tracking-[0.22em] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 disabled:opacity-60"
                style={{ fontFamily: F.sans, background: "linear-gradient(135deg,#587261,#3E5341)", color: C.cream, boxShadow: "0 14px 30px -12px rgba(47,65,55,0.55)" }}
              >
                <Send className="h-3.5 w-3.5" aria-hidden />
                {sending ? "Sending…" : "Send your wishes"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.form>
    </section>
  );
}
