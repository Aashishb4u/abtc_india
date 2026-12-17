"use client";

import { useEffect, useRef, useState } from "react";
import { JOURNEY_STOPS, floatIndexToProgress, progressToFloatIndex } from "@/lib/journey/stops";
import type { JourneyScene } from "@/lib/journey/scene";
import { ScrollTrigger } from "@/lib/gsap";
import { getLenis, setScrollGate } from "@/lib/lenis";
import { createJourneyStepper } from "@/lib/journey/stepper";

/**
 * Scroll-driven 3D journey hero: Earth -> India -> Pune -> through the clouds
 * to the ABTC campus -> inside the sanctuary.
 *
 * A tall "track" section gives scroll room; the canvas stays pinned (sticky)
 * while the site-wide Lenis + ScrollTrigger convert scroll position into 0..1
 * progress, which the Three.js scene turns into a smooth camera flight.
 */

const VH_PER_STOP = 260; // taller track = slower, more cinematic travel

export function JourneyHero() {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<JourneyScene | null>(null);
  const railBarRef = useRef<HTMLSpanElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const lastActiveRef = useRef(0);
  const lastVisibleRef = useRef(true);

  const [ready, setReady] = useState(false);
  const [noGL, setNoGL] = useState(false);
  const [{ active, visible }, setStopState] = useState({ active: 0, visible: true });

  const n = JOURNEY_STOPS.length - 1;

  useEffect(() => {
    let disposed = false;
    const cleanups: (() => void)[] = [];

    (async () => {
      const canvas = canvasRef.current;
      const track = trackRef.current;
      if (!canvas || !track) return;

      // WebGL check: fall back to a static hero instead of a blank screen
      const probe = document.createElement("canvas");
      if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) {
        setNoGL(true);
        return;
      }

      const { createJourneyScene } = await import("@/lib/journey/scene");
      if (disposed) return;

      const lowPower =
        window.matchMedia("(max-width: 768px)").matches ||
        ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;

      const scene = createJourneyScene(canvas, { lowPower, onReady: () => setReady(true) });
      sceneRef.current = scene;

      const st = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        // created after an async import: refresh it first, as the first section on the page
        refreshPriority: -1,
        onUpdate: (self) => {
          scene.setProgress(self.progress);
          const floatIdx = progressToFloatIndex(self.progress);
          const curActive = Math.round(floatIdx);
          const curVisible = Math.abs(floatIdx - curActive) < 0.3;

          if (railBarRef.current) {
            railBarRef.current.style.transform = `scaleY(${Math.min(1, floatIdx / n)})`;
          }
          if (scrollHintRef.current) {
            if (self.progress > 0.03) {
              scrollHintRef.current.classList.add("is-hidden");
            } else {
              scrollHintRef.current.classList.remove("is-hidden");
            }
          }

          if (curActive !== lastActiveRef.current || curVisible !== lastVisibleRef.current) {
            lastActiveRef.current = curActive;
            lastVisibleRef.current = curVisible;
            setStopState({ active: curActive, visible: curVisible });
          }
        },
      });

      // one wheel / trackpad / touch gesture = one stop of travel (no Lenis under reduced motion: native scroll)
      const lenis = getLenis();
      if (lenis) {
        const stopsPx = () => {
          const top = track.getBoundingClientRect().top + window.scrollY;
          const room = track.offsetHeight - window.innerHeight;
          return JOURNEY_STOPS.map((_, i) => Math.round(top + room * floatIndexToProgress(i)));
        };
        setScrollGate(createJourneyStepper(lenis, stopsPx));
        cleanups.push(() => setScrollGate(null));
      }

      // stop the WebGL loop once the hero has scrolled away: frees the GPU for the rest of the page
      const io = new IntersectionObserver(([e]) => scene.setActive(e.isIntersecting));
      io.observe(track);

      const onMove = (e: PointerEvent) => {
        scene.setPointer((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
      };
      const onResize = () => scene.resize();
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.addEventListener("pointermove", onMove, { passive: true });
      }
      window.addEventListener("resize", onResize, { passive: true });

      cleanups.push(() => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("resize", onResize);
        io.disconnect();
        st.kill();
        scene.dispose();
        sceneRef.current = null;
      });
    })();

    return () => {
      disposed = true;
      cleanups.forEach((f) => f());
    };
  }, [n]);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.offsetTop + (track.offsetHeight - window.innerHeight) * floatIndexToProgress(i);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(top, { duration: 2.2 });
    else window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      ref={trackRef}
      className="jh-track -mt-20"
      style={{ height: `${JOURNEY_STOPS.length * VH_PER_STOP}vh` }}
      aria-label="Journey from Earth orbit to ABTC India"
    >
      <div className="jh-sticky">
        <canvas ref={canvasRef} className={`jh-canvas ${ready ? "is-ready" : ""}`} aria-hidden="true" />

        {!ready && !noGL && (
          <div className="jh-loader" role="status">
            <span className="jh-loader-orb" />
            <span>Entering orbit…</span>
          </div>
        )}
        {noGL && <div className="jh-fallback" />}

        {/* narrative cards */}
        {JOURNEY_STOPS.map((s, i) => {
          const on = i === active && (visible || noGL) && (ready || noGL);
          return (
            <article
              key={s.id}
              className={`jh-card side-${s.side} ${i === 0 ? "is-intro" : ""} ${i === n ? "is-outro" : ""} ${on ? "is-on" : ""}`}
              aria-hidden={!on}
            >
              <p className="jh-eyebrow">
                {i > 0 && <span className="jh-num">{s.index}</span>}
                {s.eyebrow}
              </p>
              {i === 0 ? <h1 className="jh-title">{s.title}</h1> : <h2 className="jh-title">{s.title}</h2>}
              <p className="jh-body">{s.body}</p>
              {s.facts && (
                <dl className="jh-facts">
                  {s.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="jh-hud" aria-hidden>
                <span>{s.location}</span>
                <span>{s.coords}</span>
                <span>ALT {s.altitude}</span>
              </p>
              {i === 0 && (
                <button className="jh-btn jh-btn-ghost" onClick={() => goTo(1)} tabIndex={on ? 0 : -1}>
                  Begin the descent <span aria-hidden>↓</span>
                </button>
              )}
              {i === n && (
                <div className="jh-cta-row">
                  <a className="jh-btn jh-btn-primary" href="#about" tabIndex={on ? 0 : -1}>
                    Discover ABTC India
                  </a>
                  <a className="jh-btn jh-btn-ghost" href="/contact" tabIndex={on ? 0 : -1}>
                    Contact us
                  </a>
                </div>
              )}
            </article>
          );
        })}

        {/* progress rail */}
        <nav className="jh-rail" aria-label="Journey scenes">
          {JOURNEY_STOPS.map((s, i) => (
            <button key={s.id} className={`jh-rail-item ${i === active ? "is-active" : ""}`} onClick={() => goTo(i)}>
              <span className="jh-rail-num">{s.index}</span>
              <span className="jh-rail-label">{s.location}</span>
            </button>
          ))}
          <span ref={railBarRef} className="jh-rail-bar" style={{ transform: "scaleY(0)" }} />
        </nav>

        <div ref={scrollHintRef} className="jh-scroll-hint" aria-hidden>
          <span />
          Scroll to travel
        </div>
      </div>
    </section>
  );
}
