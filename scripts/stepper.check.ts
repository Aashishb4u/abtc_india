// Run: npx tsx scripts/stepper.check.ts
import assert from "node:assert/strict";
import { nextStop } from "../lib/journey/stepper";
const S = [95, 2000, 4000, 6200, 9300];
assert.equal(nextStop(S, 0, 1), 2000);        // page top: first gesture goes to stop 1
assert.equal(nextStop(S, 95, 1), 2000);
assert.equal(nextStop(S, 2000, 1), 4000);     // one stop at a time
assert.equal(nextStop(S, 3000, 1), 4000);     // mid-way lands on the next stop
assert.equal(nextStop(S, 9300, 1), null);     // last stop: scroll on into the page
assert.equal(nextStop(S, 4000, -1), 2000);
assert.equal(nextStop(S, 2000, -1, -100), 95);
assert.equal(nextStop(S, 95, -1, -100), null); // first stop: scroll up to page top normally
assert.equal(nextStop(S, 9300, -1, -100), 6200);
assert.equal(nextStop(S, 9350, -1, -100), 9300); // just below: re-enter at the last stop
assert.equal(nextStop(S, 12000, -1, -100), null); // far below: normal scroll
console.log("stepper ok");
