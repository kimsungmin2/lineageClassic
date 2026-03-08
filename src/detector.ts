import { config } from './config';

export function calcPresenceScore(base: Buffer, curr: Buffer): number {
  const totalPixels = base.length / 3;
  let changed = 0;

  for (let i = 0; i < base.length; i += 3) {
    const r1 = base[i];
    const g1 = base[i + 1];
    const b1 = base[i + 2];

    const r2 = curr[i];
    const g2 = curr[i + 1];
    const b2 = curr[i + 2];

    const diff =
      (Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2)) / 3;

    if (diff >= config.diffThreshold) {
      changed++;
    }
  }

  return changed / totalPixels;
}
