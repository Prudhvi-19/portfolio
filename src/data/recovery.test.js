import { cases, nextStep } from './recovery';

test.each([
  [cases[0], 'reconcile'],
  [cases[1], 'report'],
  [cases[2], 'review'],
  [{ ...cases[0], receipt: null }, 'review'],
  [
    { ...cases[0], receipt: { reference: 'P-104', status: 'pending' } },
    'review',
  ],
  [{ ...cases[1], receipt: cases[2].receipt }, 'review'],
  [{ ...cases[1], reportFailed: false }, 'done'],
])('decides the next step from evidence for %o', (input, result) => {
  expect(nextStep(input)).toBe(result);
  // A different proposal must not change the independent check.
  expect(nextStep({ ...input, suggestion: 'resubmit' })).toBe(result);
});
