export type RoiRatio = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export const config = {
  intervalMs: 350,
  diffThreshold: 18,
  changedPixelRatio: 0.06,
  consecutiveHits: 10,
  cooldownMs: 15000,

  roi: {
    x: 0.48,
    y: 0.44,
    w: 0.04,
    h: 0.04,
  } satisfies RoiRatio,

  discordWebhookUrl:
    'https://discord.com/api/webhooks/1480189360719659090/UapM16m09X3XXcRWBG7kP0lbrJ0qIn7I1wZfSQ_mLN-QzWkEqI1MLaMMfA2-zKU9b-Z4',

  debug: {
    enabled: true,
    savePreviewOnStart: true,
    previewPath: './debug-roi.png',
  },
};
