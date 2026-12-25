import { jigsawResults } from './projects';

test.each(jigsawResults)(
  'compares the same Jigsaw population for $label',
  ({ baseline, transformer }) => {
    for (const model of [baseline, transformer]) {
      expect(model.tp + model.fn + model.tn + model.fp).toBe(63978);
    }
    expect(baseline.tp + baseline.fn).toBe(transformer.tp + transformer.fn);
    // The comparison text describes this trade-off at the recorded settings.
    expect(transformer.tp).toBeGreaterThan(baseline.tp);
    expect(transformer.fp).toBeGreaterThan(baseline.fp);
  },
);
