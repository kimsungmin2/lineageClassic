import { captureRoiRaw } from './capture';
import { calcMotionScore } from './detector';
import { notify } from './notifier';
import { config } from './config';

let prev: Buffer | null = null;
let hitCount = 0;
let cooldownUntil = 0;

async function loop() {
  const now = Date.now();

  const curr = await captureRoiRaw();

  if (!prev) {
    prev = curr;
    return;
  }

  const motion = calcMotionScore(prev, curr);

  if (now < cooldownUntil) {
    prev = curr;
    return;
  }

  if (motion >= config.changedPixelRatio) {
    hitCount++;

    console.log('motion:', motion.toFixed(4), 'hits:', hitCount);
  } else {
    hitCount = Math.max(0, hitCount - 1);
  }

  if (hitCount >= config.consecutiveHits) {
    await notify('캐릭터 앞에 누가 온 것 같음');

    cooldownUntil = now + config.cooldownMs;

    hitCount = 0;
  }

  prev = curr;
}

async function main() {
  console.log('감시 시작');

  setInterval(() => {
    loop();
  }, config.intervalMs);
}

main();
