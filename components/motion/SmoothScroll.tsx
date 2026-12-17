"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIntro } from "@/lib/intro";
import { scrollGate, setLenis } from "@/lib/lenis";

/**
 * Lenis smooth scroll driven by the GSAP ticker so ScrollTrigger stays in
 * perfect sync. Scrolling is locked until the preloader has lifted.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const { ready } = useIntro();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({
      // lerp follows the wheel continuously; a fixed duration restarts its curve on every tick and feels sticky
      lerp: 0.1,
      smoothWheel: true,
      virtualScroll: scrollGate,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      anchors: { offset: -110, duration: 1.4 },
    });
    lenisRef.current = lenis;
    setLenis(lenis);
    lenis.stop();

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    // Lenis owns the timing; GSAP lag smoothing would make scroll and ScrollTrigger drift apart after a dropped frame
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = ready ? "" : "hidden";
    if (ready) {
      lenisRef.current?.start();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [ready]);

  return null;
}
