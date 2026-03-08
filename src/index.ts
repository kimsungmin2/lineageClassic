import { captureRoiRaw, saveRoiPreview } from './capture';
import { config } from './config';
import { calcPresenceScore } from './detector';
import { notify } from './notifier';
import { keyboard, Key } from '@nut-tree-fork/nut-js';

let baseline: Buffer | null = null;
let hitCount = 0;
let alertSent = false;
let tradeFlag = false;

async function loop(): Promise<void> {
  try {
    const curr = await captureRoiRaw();

    if (!baseline) {
      baseline = curr;
      return;
    }

    const presence = calcPresenceScore(baseline, curr);

    if (presence >= config.changedPixelRatio) {
      hitCount++;
      console.log(
        `[DETECT] presence=${presence.toFixed(4)} hits=${hitCount} alertSent=${alertSent}`,
      );

      if (hitCount >= config.consecutiveHits && !alertSent) {
        await notify(`손님 받아라`);

        alertSent = true;
      }

      if (hitCount >= 30 && !tradeFlag) {
        await keyboard.type(Key.F6);
        tradeFlag = true;
      }
    } else {
      if (hitCount > 0 || alertSent || tradeFlag) {
      }

      hitCount = 0;
      alertSent = false;
      tradeFlag = false;
    }
  } catch (error) {}
}

async function main(): Promise<void> {
  if (config.debug.enabled && config.debug.savePreviewOnStart) {
    await saveRoiPreview();
  }

  setInterval(() => {
    void loop();
  }, config.intervalMs);
}

void main();
