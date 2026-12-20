"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MemberPhoto } from "@/components/ui/MemberPhoto";
import { Icon } from "@/components/ui/Icon";
import type { Member } from "@/lib/committee";

export function MemberModal({ member, onClose }: { member: Member | null; onClose: () => void }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!member) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [member, onClose]);

  // Portal: an ancestor with a transform would otherwise trap and clip position:fixed.
  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {member && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-midnight/90 p-3 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button type="button" aria-label="Close" className="absolute inset-0 cursor-default" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="member-title"
            className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl sm:max-h-[min(88dvh,780px)] md:h-[min(88dvh,640px)] flex-col overflow-hidden rounded-3xl border border-white/70 bg-white shadow-glass-dark md:flex-row"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <figure className="relative h-48 shrink-0 overflow-hidden bg-royal-navy sm:h-56 md:h-auto md:w-[300px] lg:w-[340px]">
              <MemberPhoto member={member} className="absolute inset-0 h-full w-full" />
              {member.src && <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/10 to-transparent" />}
              <figcaption className={`absolute inset-x-0 bottom-0 p-4 sm:p-5 ${member.src ? "text-white" : "bg-gradient-to-t from-[#D9E1F1] to-transparent pt-10 text-royal-navy"}`}>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] opacity-80">{member.role}</p>
                <p className="font-display text-base font-semibold">ABTC India</p>
              </figcaption>
            </figure>

            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
              <div className="flex shrink-0 items-start justify-between gap-4 px-6 pb-2 pt-5 sm:px-8 sm:pt-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-electric-blue">Committee 2026–2029</p>
                  <h2 id="member-title" className="mt-1 font-display text-2xl font-bold text-royal-navy sm:text-3xl">
                    {member.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ice-blue text-royal-navy transition hover:bg-ice-blue"
                  aria-label="Close"
                >
                  <Icon name="close" />
                </button>
              </div>

              <div
                data-lenis-prevent
                className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 pb-8 pt-3 text-sm leading-6 text-accent-navy [mask-image:linear-gradient(to_bottom,black_calc(100%-2rem),transparent)] sm:px-8 sm:text-[15px] sm:leading-7"
              >
                {member.intro && <p>{member.intro}</p>}
                {member.facts && (
                  <dl className="grid gap-3 rounded-2xl border border-ice-blue bg-ice-blue/40 p-4 sm:grid-cols-2">
                    {member.facts.map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-[10px] font-bold uppercase tracking-wider text-electric-blue">{k}</dt>
                        <dd className="text-sm font-semibold text-royal-navy">{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {member.lists?.map((l) => (
                  <div key={l.title}>
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-electric-blue">{l.title}</h3>
                    <ul className="mt-2 space-y-1.5">
                      {l.items.map((i) => (
                        <li key={i} className="flex gap-2">
                          <Icon name="check_circle" filled className="mt-0.5 text-base text-electric-blue" />
                          <span>{i}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="flex shrink-0 justify-end border-t border-ice-blue px-6 py-3 sm:px-8">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl bg-royal-navy px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
