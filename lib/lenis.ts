import type Lenis from "lenis";
import type { VirtualScrollData } from "lenis";

let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

/**
 * One optional gate in front of Lenis' wheel/touch handling. A section can claim
 * gestures (e.g. step through the journey hero) by returning false, after which
 * Lenis ignores that event.
 */
type ScrollGate = (data: VirtualScrollData) => boolean;
let gate: ScrollGate | null = null;

export const setScrollGate = (g: ScrollGate | null) => {
  gate = g;
};
export const scrollGate: ScrollGate = (data) => (gate ? gate(data) : true);
