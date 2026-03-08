import { captureRoiRaw, saveRoiPreview } from './capture';
import { config } from './config';
import { calcPresenceScore } from './detector';
import { notify } from './notifier';

let baseline: Buffer | null = null;
let hitCount = 0;
let alertSent = false;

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

      if (hitCount >= config.consecutiveHits && !alertSent) {
        await notify(`손님 받아라`);

        alertSent = true;
      }
    } else {
      if (hitCount > 0 || alertSent) {
      }

      hitCount = 0;
      alertSent = false;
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
