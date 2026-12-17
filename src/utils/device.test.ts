import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectDevice,
  resolveDownloadUrl,
  shouldShowAppStoreLink,
} from './device';
import { BRAND } from '../config/brand';

test('detectDevice identifies iOS user agents (iPhone, iPad, iPod, iPadOS)', () => {
  assert.equal(
    detectDevice(
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
    ),
    'ios'
  );
  assert.equal(
    detectDevice(
      'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15'
    ),
    'ios'
  );
  assert.equal(
    detectDevice(
      'Mozilla/5.0 (iPod touch; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15'
    ),
    'ios'
  );
  assert.equal(
    detectDevice(
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',
      5
    ),
    'ios'
  );
});

test('detectDevice identifies Android phones and tablets', () => {
  assert.equal(
    detectDevice(
      'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'
    ),
    'android'
  );
  assert.equal(
    detectDevice(
      'Mozilla/5.0 (Linux; Android 13; SM-X900) AppleWebKit/537.36 Safari/537.36'
    ),
    'android'
  );
});

test('detectDevice defaults to desktop for desktop browsers and empty UAs', () => {
  assert.equal(
    detectDevice(
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
      0
    ),
    'desktop'
  );
  assert.equal(
    detectDevice(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36'
    ),
    'desktop'
  );
  assert.equal(
    detectDevice(
      'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36'
    ),
    'desktop'
  );
  assert.equal(detectDevice(''), 'desktop');
});

test('resolveDownloadUrl routes all platforms to Google Play when App Store is not configured', () => {
  assert.equal(resolveDownloadUrl('ios', BRAND), BRAND.playStoreUrl);
  assert.equal(resolveDownloadUrl('android', BRAND), BRAND.playStoreUrl);
  assert.equal(resolveDownloadUrl('desktop', BRAND), BRAND.playStoreUrl);
});

test('resolveDownloadUrl routes iOS to App Store when an App Store URL is provided', () => {
  const dualStoreBrand = {
    playStoreUrl: BRAND.playStoreUrl,
    appStoreUrl: 'https://apps.apple.com/app/id123456789',
  };
  assert.equal(
    resolveDownloadUrl('ios', dualStoreBrand),
    dualStoreBrand.appStoreUrl
  );
  assert.equal(
    resolveDownloadUrl('android', dualStoreBrand),
    dualStoreBrand.playStoreUrl
  );
});

test('shouldShowAppStoreLink only returns true on desktop when App Store URL exists', () => {
  assert.equal(shouldShowAppStoreLink('desktop', BRAND), false);
  assert.equal(
    shouldShowAppStoreLink('desktop', {
      appStoreUrl: 'https://apps.apple.com/app/id123456789',
    }),
    true
  );
  assert.equal(
    shouldShowAppStoreLink('ios', {
      appStoreUrl: 'https://apps.apple.com/app/id123456789',
    }),
    false
  );
});
