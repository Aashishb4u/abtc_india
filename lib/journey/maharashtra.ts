/**
 * Simplified Maharashtra state border as [lon, lat], clockwise from the
 * Gujarat border on the coast. Hand-traced at roughly 0.1–0.2° accuracy: enough
 * for a soft outline at the Pune stop's zoom, not for cartographic use.
 * shortcut: approximate trace; swap in an official boundary (e.g. Survey of India / Natural Earth admin-1) if the outline ever needs to be exact.
 */
export const MAHARASHTRA_BORDER: [number, number][] = [
  // Konkan coast, north to south
  [72.75, 20.15], [72.72, 19.75], [72.8, 19.3], [72.82, 18.92], [72.88, 18.62],
  [72.98, 18.25], [73.08, 17.85], [73.27, 17.0], [73.38, 16.45], [73.48, 16.05],
  [73.68, 15.72],
  // Goa and Karnataka border, west to east
  [73.9, 15.78], [74.12, 15.72], [74.25, 15.66], [74.38, 15.9], [74.35, 16.25],
  [74.52, 16.55], [74.8, 16.68], [75.1, 16.85], [75.45, 16.9], [75.7, 17.12],
  [76.05, 17.3], [76.35, 17.35], [76.65, 17.62], [77.0, 18.02], [77.35, 18.38],
  // Telangana border (Manjira, Penganga, Wardha, Pranhita)
  [77.72, 18.5], [77.95, 18.88], [78.1, 19.3], [78.4, 19.62], [78.75, 19.78],
  [79.1, 19.55], [79.45, 19.48], [79.8, 19.15], [80.0, 18.75],
  // Chhattisgarh border, south to north
  [80.32, 18.88], [80.55, 19.3], [80.78, 19.9], [80.9, 20.35], [80.85, 20.8],
  [80.72, 21.3], [80.45, 21.6],
  // Madhya Pradesh border, east to west along the Satpuras
  [80.0, 21.62], [79.5, 21.55], [79.0, 21.55], [78.5, 21.52], [78.2, 21.55],
  [77.6, 21.75], [77.05, 21.62], [76.5, 21.35], [76.2, 21.12], [75.8, 21.35],
  [75.2, 21.45], [74.8, 21.5], [74.4, 21.75], [74.1, 21.95],
  // Gujarat border, north to south
  [73.85, 21.75], [73.8, 21.35], [73.6, 21.0], [73.55, 20.8], [73.35, 20.45],
  [73.05, 20.3],
];
