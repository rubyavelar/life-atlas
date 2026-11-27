import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contrastRatio, wcagLevel } from '../src/lib/contrast';

// Text pairs actually used in the UI must pass WCAG AA (4.5:1).
const TEXT_PAIRS: [string, string, string][] = [
  ['body text: slate on white', '#243B53', '#FFFFFF'],
  ['body text: slate on ice blue', '#243B53', '#EFF7FF'],
  ['links: primary-strong on white', '#2F6DB8', '#FFFFFF'],
  ['links: primary-strong on ice blue', '#2F6DB8', '#EFF7FF'],
  ['muted text: slate-3 on white', '#5C7590', '#FFFFFF'],
  ['primary button: white on primary-strong', '#FFFFFF', '#2F6DB8'],
  ['warning badge', '#9A6200', '#FFF3D9'],
  ['success badge', '#17784D', '#E2F6EC'],
  ['danger badge', '#B02E3F', '#FDE8EB'],
  ['phrase box: slate on baby blue', '#243B53', '#B8DFFF'],
  ['dark mode text on dark surface', '#E6F0FB', '#172A40'],
];

for (const [name, fg, bg] of TEXT_PAIRS) {
  test(`AA contrast — ${name}`, () => {
    const ratio = contrastRatio(fg, bg);
    assert.ok(ratio >= 4.5, `${name}: ${ratio}:1`);
  });
}

test('primary blue alone is not used for body text (fails AA on white)', () => {
  assert.equal(wcagLevel(contrastRatio('#629BE5', '#FFFFFF')), 'Fail');
});
