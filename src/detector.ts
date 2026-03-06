import { config } from './config';

export function calcMotionScore(prev: Buffer, curr: Buffer): number {
  const totalPixels = prev.length / 3; // RGB
  let changed = 0;

  for (let i = 0; i < prev.length; i += 3) {
    const r1 = prev[i];
    const g1 = prev[i + 1];
    const b1 = prev[i + 2];

    const r2 = curr[i];
    const g2 = curr[i + 1];
    const b2 = curr[i + 2];

    const dr = Math.abs(r1 - r2);
    const dg = Math.abs(g1 - g2);
    const db = Math.abs(b1 - b2);

    const diff = (dr + dg + db) / 3;

    if (diff >= config.diffThreshold) {
      changed++;
    }
  }

  return changed / totalPixels;
}
