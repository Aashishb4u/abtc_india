import type Lenis from "lenis";
import type { VirtualScrollData } from "lenis";

/**
 * Where a scroll gesture in direction `dir` should land, given the stop
 * positions `stops` (ascending px) and the current scroll target `t`.
 * Returns null when the gesture is outside the journey and should scroll normally.
 * `delta` lets an upward gesture from just below the journey re-enter it at the last stop.
 */
export function nextStop(stops: number[], t: number, dir: 1 | -1, delta = 0, eps = 2): number | null {
  const first = stops[0];
  const last = stops[stops.length - 1];
  if (dir > 0) {
    if (t >= last - eps) return null;
    return stops.find((p) => p > Math.max(t, first) + eps) ?? null;
  }
  if (t <= first + eps) return null;
  if (t > last + eps) return t + delta > last ? null : last; // below the journey: re-enter at its last stop
  for (let i = stops.length - 1; i >= 0; i--) if (stops[i] < t - eps) return stops[i];
  return null;
}

const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const STEP_DURATION = 1.15; // s
const QUIET_GAP = 180; // ms without wheel input that ends a gesture (incl. trackpad inertia)
const SWIPE_MIN = 36; // px of touch travel that counts as a swipe

/**
 * Lenis scroll gate that turns each wheel / trackpad / touch gesture inside the
 * journey into exactly one stop of travel. Inertia that follows a step is swallowed,
 * so one flick never skips a stop or spills out of the journey.
 */
export function createJourneyStepper(lenis: Lenis, getStops: () => number[]) {
  let busyUntil = 0; // a step animation is running until this time
  let swallowing = false; // the gesture that started a step is still sending events
  let lastWheel = 0;
  let lastAbs = 0;
  let touchSum = 0;
  let touchClaimed: boolean | null = null;

  const go = (to: number) => {
    busyUntil = performance.now() + STEP_DURATION * 1000 + 60;
    swallowing = true;
    lenis.scrollTo(to, { duration: STEP_DURATION, easing: easeInOutCubic, lock: true });
  };
  const claim = (e: Event) => {
    if (e.cancelable) e.preventDefault();
    return false;
  };

  return ({ deltaY, event }: VirtualScrollData): boolean => {
    if (lenis.isStopped) return true;
    const now = performance.now();
    const busy = now < busyUntil;

    if (event.type === "wheel") {
      const gap = now - lastWheel;
      const abs = Math.abs(deltaY);
      // a pause, or a sharp new push during decaying inertia, starts a new gesture
      const fresh = gap > QUIET_GAP || abs > lastAbs * 1.6 + 8;
      lastWheel = now;
      lastAbs = abs;
      if (busy) return claim(event);
      if (swallowing && !fresh) return claim(event);
      swallowing = false;
      if (!deltaY) return true;
      const to = nextStop(getStops(), lenis.targetScroll, deltaY > 0 ? 1 : -1, deltaY);
      if (to === null) return true;
      go(to);
      return claim(event);
    }

    // touch: claim the swipe once its direction is clear, step once on release
    if (event.type === "touchstart") {
      touchSum = 0;
      touchClaimed = busy ? true : null;
      return true;
    }
    if (event.type === "touchmove") {
      touchSum += deltaY;
      if (touchClaimed === null && Math.abs(touchSum) > 8) {
        touchClaimed = nextStop(getStops(), lenis.scroll, touchSum > 0 ? 1 : -1, touchSum) !== null;
      }
      return touchClaimed || busy ? claim(event) : true;
    }
    if (event.type === "touchend") {
      const claimed = touchClaimed;
      touchClaimed = null;
      if (!claimed || busy || Math.abs(touchSum) < SWIPE_MIN) return !claimed;
      const to = nextStop(getStops(), lenis.scroll, touchSum > 0 ? 1 : -1, touchSum);
      if (to !== null) go(to);
      return false;
    }
    return true;
  };
}
