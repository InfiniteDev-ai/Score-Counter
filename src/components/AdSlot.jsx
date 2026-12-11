import React, { useEffect, useRef } from 'react';

const ADSENSE_CLIENT = (import.meta.env.VITE_ADSENSE_CLIENT || '').trim();
const ADSENSE_SLOT = (import.meta.env.VITE_ADSENSE_SLOT || '').trim();

export const ADS_ENABLED = Boolean(ADSENSE_CLIENT && ADSENSE_SLOT);

let scriptPromise = null;

function loadAdSenseScript() {
  if (!ADS_ENABLED) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve) => {
    if (document.querySelector('script[data-adsense-loader]')) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
    script.setAttribute('data-adsense-loader', 'true');
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.head.appendChild(script);
  });

  return scriptPromise;
}

export function AdSlot({ className = '', format = 'auto', minHeight = 50 }) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!ADS_ENABLED || pushedRef.current) return undefined;

    let cancelled = false;
    loadAdSenseScript().then(() => {
      if (cancelled || pushedRef.current) return;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushedRef.current = true;
      } catch {
        // AdSense may not be ready yet; it will retry on next mount
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!ADS_ENABLED) {
    if (!import.meta.env.DEV) return null;
    return (
      <div
        className={`flex items-center justify-center rounded-xl border border-dashed border-white/25 bg-white/5 text-[10px] text-white/40 ${className}`}
        style={{ minHeight }}
      >
        Ad space — set VITE_ADSENSE_CLIENT and VITE_ADSENSE_SLOT
      </div>
    );
  }

  return (
    <div className={className} style={{ minHeight }}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '100%' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={ADSENSE_SLOT}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
