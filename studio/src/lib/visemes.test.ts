import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ARKIT, OCULUS, blinkAt, cueIndexAt, paramsAt, weightsAt} from './visemes.ts';
import type {MouthCue} from '../types.ts';

const cues: MouthCue[] = [
  {start: 0, end: 0.5, value: 'X'},
  {start: 0.5, end: 0.7, value: 'D'},
  {start: 0.7, end: 1.0, value: 'A'},
];

test('cueIndexAt finds the active cue and handles gaps', () => {
  assert.equal(cueIndexAt(cues, 0.1), 0);
  assert.equal(cueIndexAt(cues, 0.5), 1);
  assert.equal(cueIndexAt(cues, 0.99), 2);
  assert.equal(cueIndexAt(cues, 5), -1);
});

test('weights reach the target shape after the blend window', () => {
  const w = weightsAt(cues, 0.65, OCULUS);
  assert.equal(w.viseme_aa, 1);
  const a = weightsAt(cues, 0.9, ARKIT);
  assert.ok(a.mouthClose > 0.49);
});

test('weights blend at a cue boundary', () => {
  const w = weightsAt(cues, 0.53, OCULUS);
  assert.ok(w.viseme_aa > 0.3 && w.viseme_aa < 0.7);
  assert.ok(w.viseme_sil > 0.3 && w.viseme_sil < 0.7);
});

test('same time gives the same face (determinism)', () => {
  assert.deepEqual(paramsAt(cues, 0.61), paramsAt(cues, 0.61));
  assert.equal(blinkAt(12.345), blinkAt(12.345));
});

test('blinks happen and stay within 0..1', () => {
  let maxV = 0;
  for (let f = 0; f < 30 * 30; f++) {
    const v = blinkAt(f / 30);
    assert.ok(v >= 0 && v <= 1);
    maxV = Math.max(maxV, v);
  }
  assert.ok(maxV > 0.5, 'expected at least one blink in 30 s');
});
