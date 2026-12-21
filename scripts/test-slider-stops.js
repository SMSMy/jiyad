#!/usr/bin/env node
/** nearestStop: the thumb position for a saved value, including the unlimited stop. Needs Node 22.18+. */
const path = require('path');
const { pathToFileURL } = require('url');
let failed = 0;
const check = (name, ok) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failed++;
};
(async () => {
  const { nearestStop, sliderIndexAt, sliderLogicalX } = await import(pathToFileURL(path.join(__dirname, '..', 'utils/sliderStops.ts')).href);
  const stops = [0, 10, 20, 40, Infinity];
  check('exact stop', nearestStop(stops, 20) === 2);
  check('between stops goes to the nearer', nearestStop(stops, 42) === 3 && nearestStop(stops, 12) === 1);
  check('unlimited value finds the No limit stop', nearestStop(stops, Infinity) === 4);
  check('finite value never lands on the Infinity stop', nearestStop(stops, 1e9) === 3);
  check('past the last finite stop with no unlimited stop', nearestStop([1, 2, 3], 99) === 2);
  check('below the first stop', nearestStop([5, 10], 1) === 0);
  check('LTR pointer maps left to right', sliderIndexAt(22, 344, 22, 300, 10, false) === 0 && sliderIndexAt(322, 344, 22, 300, 10, false) === 10);
  check('RTL pointer maps right to left', sliderIndexAt(22, 344, 22, 300, 10, true) === 10 && sliderIndexAt(322, 344, 22, 300, 10, true) === 0);
  check('RTL quarter pointer maps from right', sliderIndexAt(97, 344, 22, 300, 10, true) === 8);
  check('RTL logical x flips for nearest thumb', sliderLogicalX(100, 344, true) === 244 && sliderLogicalX(100, 344, false) === 100);
  process.exit(failed ? 1 : 0);
})();
