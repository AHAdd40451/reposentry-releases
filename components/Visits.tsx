'use client';
import { useEffect } from 'react';
import { API_URL } from '@/lib/config';

/**
 * Counts a page view in our own API: the page, the site it was opened from and a campaign tag (utm_source). No cookie,
 * nothing kept in the browser, and no third party. Browsers that ask not to be tracked aren't counted, nor are shared
 * videos (their address is private). Local previews don't count either.
 */
export function Visits() {
  useEffect(() => {
    const n = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (n.doNotTrack === '1' || n.globalPrivacyControl || n.webdriver) return;
    if (/^\/v(\/|$)/.test(location.pathname) || (location.hostname === 'localhost' && !API_URL.includes('localhost'))) return;
    let from = '';
    try { const h = new URL(document.referrer).hostname; if (h !== location.hostname) from = h; } catch { /* opened directly */ }
    const campaign = new URLSearchParams(location.search).get('utm_source') ?? '';
    fetch(`${API_URL}/public/visits`, {
      method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: location.pathname.slice(0, 200), from: from.slice(0, 100), campaign: campaign.slice(0, 60) }),
    }).catch(() => { /* counting must never get in anyone's way */ });
  }, []);
  return null;
}
