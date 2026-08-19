import { describe, it, expect } from 'vitest';
import { hasBadDashes, walkStrings } from '../text';

describe('hasBadDashes', () => {
  it('flags em and en dashes', () => {
    expect(hasBadDashes('a — b')).toBe(true);
    expect(hasBadDashes('2020–2024')).toBe(true);
  });

  it('accepts hyphens and words', () => {
    expect(hasBadDashes('air-gapped, 2020 to 2024')).toBe(false);
  });
});

describe('walkStrings', () => {
  it('visits every string in nested data with a path', () => {
    const seen = [];
    walkStrings({ a: 'x', b: ['y', { c: 'z', n: 1, none: null }] }, (s, p) => seen.push(`${p}=${s}`));
    expect(seen).toEqual(['$.a=x', '$.b[0]=y', '$.b[1].c=z']);
  });

  it('handles a bare string', () => {
    const seen = [];
    walkStrings('solo', (s) => seen.push(s));
    expect(seen).toEqual(['solo']);
  });
});
