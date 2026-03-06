import screenshot from 'screenshot-desktop';
import sharp from 'sharp';
import { config } from './config';

export async function captureRoiRaw() {
  const img = await screenshot({ format: 'png' });

  const metadata = await sharp(img).metadata();

  const width = metadata.width!;
  const height = metadata.height!;

  const roi = {
    left: Math.floor(width * config.roi.x),
    top: Math.floor(height * config.roi.y),
    width: Math.floor(width * config.roi.w),
    height: Math.floor(height * config.roi.h),
  };

  const raw = await sharp(img).extract(roi).removeAlpha().raw().toBuffer();

  return raw;
}
