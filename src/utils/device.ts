import type { BrandConfig } from '../config/brand';

export type DevicePlatform = 'ios' | 'android' | 'desktop';

/**
 * Classifies the visitor's platform from their browser user agent string
 * (and optional touch points for iPadOS Safari reporting as Macintosh).
 */
export function detectDevice(
  userAgent: string,
  maxTouchPoints = 0
): DevicePlatform {
  const ua = userAgent || '';

  if (/android/i.test(ua)) {
    return 'android';
  }

  if (/iPhone|iPad|iPod/i.test(ua)) {
    return 'ios';
  }

  if (/Macintosh/i.test(ua) && maxTouchPoints > 1) {
    return 'ios';
  }

  return 'desktop';
}

/**
 * Resolves the primary download destination for the detected platform.
 * Routes iOS to the App Store only when a live App Store URL is configured;
 * otherwise routes all visitors directly to Google Play.
 */
export function resolveDownloadUrl(
  device: DevicePlatform,
  brand: Pick<BrandConfig, 'appStoreUrl' | 'playStoreUrl'>
): string {
  if (device === 'ios' && brand.appStoreUrl) {
    return brand.appStoreUrl;
  }
  return brand.playStoreUrl;
}

/**
 * Returns true when both store badges should be shown side-by-side.
 */
export function shouldShowAppStoreLink(
  device: DevicePlatform,
  brand: Pick<BrandConfig, 'appStoreUrl'>
): boolean {
  return device === 'desktop' && Boolean(brand.appStoreUrl);
}
