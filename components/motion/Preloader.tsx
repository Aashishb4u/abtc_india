"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useIntro } from "@/lib/intro";

/**
 * Intro: the same "Entering orbit…" screen the 3D hero shows while it loads, held
 * briefly on black and then faded into the page, so the first frame already belongs
 * to the space journey. Skipped for reduced motion and repeat visits within the session.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const { setReady, setCleared } = useIntro();
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let seen = false;
      try {
        seen = sessionStorage.getItem("abtc-intro") === "1";
        sessionStorage.setItem("abtc-intro", "1");
      } catch {}

      if (reduce || seen) {
        setReady(true);
        setCleared(true);
        setDone(true);
        return;
      }

      gsap
        .timeline()
        .fromTo(".pl-orbit", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" })
        .add(() => setReady(true), "+=0.7")
        .to(root.current, {
          autoAlpha: 0,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete: () => {
            setDone(true);
            setCleared(true);
          },
        });
    },
    { scope: root }
  );

  if (done) return null;

  return (
    <div id="preloader" ref={root} className="fixed inset-0 z-[100] bg-black" role="status">
      <div className="pl-orbit jh-loader" style={{ visibility: "hidden" }}>
        <span className="jh-loader-orb" />
        <span>Entering orbit…</span>
      </div>
    </div>
  );
}
