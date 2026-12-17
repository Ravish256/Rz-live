import { useMemo } from 'react';
import { ArrowRight, Download, Radio } from 'lucide-react';
import { BRAND } from '../config/brand';
import {
  detectDevice,
  resolveDownloadUrl,
  shouldShowAppStoreLink,
} from '../utils/device';
import { BrandLogo } from './BrandLogo';

function GooglePlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 shrink-0"
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M3.609 1.814L13.792 12 3.61 22.186a1.97 1.97 0 0 1-.61-1.43V3.244c0-.558.234-1.062.609-1.43Z"
        fill="#4285F4"
      />
      <path
        d="M17.207 8.585L13.792 12l3.415 3.415 3.854-2.187c.77-.437.77-1.547 0-1.984l-3.854-2.659Z"
        fill="#FBBC04"
      />
      <path
        d="M3.609 22.186L13.792 12l3.415 3.415-11.982 6.801a1.94 1.94 0 0 1-1.616-.03Z"
        fill="#EA4335"
      />
      <path
        d="M17.207 8.585L5.225 1.784a1.94 1.94 0 0 0-1.616.03L13.792 12l3.415-3.415Z"
        fill="#34A853"
      />
    </svg>
  );
}

export function SharePage() {
  const device = useMemo(() => {
    if (typeof navigator === 'undefined') {
      return 'desktop';
    }
    return detectDevice(navigator.userAgent, navigator.maxTouchPoints ?? 0);
  }, []);

  const downloadUrl = resolveDownloadUrl(device, BRAND);
  const showAppStore = shouldShowAppStoreLink(device, BRAND);

  return (
    <div className="rz-bg relative min-h-screen overflow-hidden text-white">
      {/* Ambient floating gradient orbs and subtle film grain */}
      <div className="rz-orb rz-orb-a" aria-hidden="true" />
      <div className="rz-orb rz-orb-b" aria-hidden="true" />
      <div className="rz-grain" aria-hidden="true" />

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col px-6 pb-10 pt-14">
        {/* Live status indicator */}
        <div className="rz-animate-fade-up flex items-center gap-2 self-start rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-white">
          <span className="rz-live-dot" aria-hidden="true" />
          <span>{BRAND.liveBadge}</span>
        </div>

        {/* Brand mark */}
        <BrandLogo className="mt-10" />

        {/* Brand heading */}
        <h1
          data-testid="brand-name"
          className="rz-display rz-animate-fade-up [animation-delay:140ms] mt-6 text-4xl text-white sm:text-5xl"
        >
          {BRAND.name}
        </h1>

        {/* Brand tagline */}
        <p
          data-testid="brand-tagline"
          className="rz-animate-fade-up [animation-delay:200ms] mt-3 text-base leading-relaxed text-white/70"
        >
          {BRAND.tagline}
        </p>

        {/* Primary and secondary actions pinned toward the lower viewport */}
        <div className="mt-auto w-full pt-10">
          <a
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="download-button"
            data-device={device}
            className="rz-cta rz-animate-fade-up [animation-delay:260ms] flex w-full items-center justify-center gap-3 whitespace-nowrap rounded-full py-4 text-lg font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff2d78]"
          >
            <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Download on Google Play</span>
          </a>

          <div
            data-testid="store-links"
            className="rz-animate-fade-up [animation-delay:320ms] mt-4 flex w-full gap-3"
          >
            <a
              href={BRAND.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="play-store-link"
              className="flex flex-1 items-center justify-center gap-3 rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-left text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d78]"
            >
              <GooglePlayIcon />
              <span>
                <span className="block text-[10px] font-semibold uppercase tracking-widest text-white/55">
                  Get it on
                </span>
                <span className="whitespace-nowrap text-base font-semibold leading-tight text-white">
                  Google Play
                </span>
              </span>
            </a>

            {showAppStore && BRAND.appStoreUrl && (
              <a
                href={BRAND.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="app-store-link"
                className="flex flex-1 items-center justify-center rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-center text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d78]"
              >
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-widest text-white/55">
                    Download on the
                  </span>
                  <span className="whitespace-nowrap text-base font-semibold leading-tight text-white">
                    App Store
                  </span>
                </span>
              </a>
            )}
          </div>

          <a
            href={BRAND.webAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="start-now-link"
            className="rz-animate-fade-up [animation-delay:380ms] mt-5 flex items-center justify-center gap-2 whitespace-nowrap py-2 text-sm font-semibold text-white/80 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff2d78]"
          >
            <Radio className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Start Now</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </main>
    </div>
  );
}
