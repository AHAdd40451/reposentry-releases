'use client';
import { usePathname } from 'next/navigation';
import { SupportWidget } from '@/components/SupportWidget';

/** The support chat on every page except shared videos, where it would sit over the comments. */
export function SiteSupport({ api }: { api: string }) {
  const path = usePathname() ?? '';
  if (/^\/v(\/|$)/.test(path)) return null;
  return <SupportWidget api={api} storageKey="rs_support_site" dark />;
}
