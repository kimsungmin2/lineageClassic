import fs from 'node:fs/promises';
import screenshot from 'screenshot-desktop';
import sharp from 'sharp';
import { config, type RoiRatio } from './config';

export type RoiPixels = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export function getRoiPixels(
  screenWidth: number,
  screenHeight: number,
  roi: RoiRatio,
): RoiPixels {
  return {
    left: Math.floor(screenWidth * roi.x),
    top: Math.floor(screenHeight * roi.y),
    width: Math.floor(screenWidth * roi.w),
    height: Math.floor(screenHeight * roi.h),
  };
}

export async function captureScreenPng(): Promise<Buffer> {
  return screenshot({ format: 'png' });
}

export async function captureRoiRaw(): Promise<Buffer> {
  const img = await captureScreenPng();
  const metadata = await sharp(img).metadata();

  if (!metadata.width || !metadata.height) {
    throw new Error('화면 크기를 읽을 수 없음');
  }

  const roi = getRoiPixels(metadata.width, metadata.height, config.roi);

  return sharp(img).extract(roi).removeAlpha().raw().toBuffer();
}

export async function saveRoiPreview(): Promise<void> {
  const img = await captureScreenPng();
  const metadata = await sharp(img).metadata();

  if (!metadata.width || !metadata.height) {
    throw new Error('화면 크기를 읽을 수 없음');
  }

  const roi = getRoiPixels(metadata.width, metadata.height, config.roi);

  const svg = Buffer.from(`
    <svg width="${metadata.width}" height="${metadata.height}">
      <rect
        x="${roi.left}"
        y="${roi.top}"
        width="${roi.width}"
        height="${roi.height}"
        fill="rgba(255,0,0,0.15)"
        stroke="red"
        stroke-width="4"
      />
    </svg>
  `);

  const output = await sharp(img)
    .composite([{ input: svg, top: 0, left: 0 }])
    .png()
    .toBuffer();

  await fs.writeFile(config.debug.previewPath, output);
}
