import test from 'node:test';
import assert from 'node:assert/strict';

test('partial progress records preserve usable fields and allow new completions', async t => {
  let saved = { lastLesson: 'second' };
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: () => JSON.stringify(saved),
    setItem: (_, value) => { saved = JSON.parse(value); }
  } });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else delete globalThis.localStorage;
  });
  const progress = await import('../js/progress.js?partial');
  assert.equal(progress.getLastLesson(), 'second');
  assert.equal(progress.isComplete('first'), false);
  progress.markComplete('first');
  assert.ok(saved.completed.first);
});
