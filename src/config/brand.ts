export interface BrandConfig {
  name: string;
  tagline: string;
  liveBadge: string;
  playStoreUrl: string;
  appStoreUrl?: string;
  webAppUrl: string;
}

export const BRAND: BrandConfig = {
  name: 'Rz Live',
  tagline:
    'Join live streams, connect with people, and make friends from around the world.',
  liveBadge: 'LIVE NOW',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.rzlive.app',
  webAppUrl: 'https://rzlive.app/',
};
