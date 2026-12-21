import { videoSitesCopy as EN_videoSitesCopy } from '../selfUpdateCopy.ts';
import { videoSitesCopy as AR_videoSitesCopy } from './ar-extra1.ts';
import { makeBilingualCopy } from './index.ts';

export const videoSitesCopy: typeof EN_videoSitesCopy = makeBilingualCopy(
  EN_videoSitesCopy as object,
  AR_videoSitesCopy as any,
) as typeof EN_videoSitesCopy;
