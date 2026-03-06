export const config = {
  intervalMs: 180,
  diffThreshold: 18,
  changedPixelRatio: 0.06,
  consecutiveHits: 4,
  cooldownMs: 15000,

  roi: {
    x: 0.42,
    y: 0.56,
    w: 0.16,
    h: 0.12,
  },

  discordWebhookUrl: '',
};

export type RoiRatio = {
  x: number;
  y: number;
  w: number;
  h: number;
};
