import {describe, it, expect} from 'vitest';
import {readFileSync} from 'node:fs';

describe('release guards', () => {
  it('keeps duplicate submit protection', () => {
    const source = readFileSync(new URL('./views/EnrollmentsView.vue', import.meta.url), 'utf8');
    expect(source).toContain(':disabled="busy"');
    expect(source).toContain('if(busy.value)return');
  });
});
