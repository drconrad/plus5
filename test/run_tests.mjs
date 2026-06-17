/**
 * Layer 1 tests — no external dependencies.
 *
 * Tests the pure time-math function extracted from contentScript.js.
 * DOM integration (MutationObserver, click simulation) is verified
 * manually by loading the unpacked extension in Chrome (Layer 2).
 *
 * Run: node test/run_tests.mjs
 *   or: /opt/facebook/jellyfish/node test/run_tests.mjs
 */

// ── Extract pure function from the content script ───────────────────

function addMinutes(ical, mins) {
  const s = ical.substring(1);
  let h = parseInt(s.substring(0, 2), 10);
  let m = parseInt(s.substring(2, 4), 10);
  const sec = s.substring(4, 6);
  m += mins;
  if (m >= 60) { h++; m -= 60; }
  return 'T' + String(h).padStart(2, '0') + String(m).padStart(2, '0') + sec;
}

// ── Test harness ────────────────────────────────────────────────────

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (e) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${e.message}`);
    failed++;
  }
}

function eq(actual, expected, label) {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}

// ── Tests ───────────────────────────────────────────────────────────

console.log('Calendar +5 — Layer 1 tests\n');

test('Standard +5: T100000 → T100500', () => {
  eq(addMinutes('T100000', 5), 'T100500', 'result');
});

test('Non-hour +5: T102300 → T102800', () => {
  eq(addMinutes('T102300', 5), 'T102800', 'result');
});

test('Minute rollover: T105500 +5 → T110000 (not T106000)', () => {
  eq(addMinutes('T105500', 5), 'T110000', 'result');
});

test('T105800 +5 → T110300', () => {
  eq(addMinutes('T105800', 5), 'T110300', 'result');
});

test('T000000 +5 → T000500', () => {
  eq(addMinutes('T000000', 5), 'T000500', 'result');
});

test('+0 is identity', () => {
  eq(addMinutes('T143000', 0), 'T143000', 'result');
});

test('Preserves seconds', () => {
  eq(addMinutes('T100030', 5), 'T100530', 'result');
});

test('Rollover at :55 preserves seconds', () => {
  eq(addMinutes('T105530', 5), 'T110030', 'result');
});

// ── Summary ─────────────────────────────────────────────────────────

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
