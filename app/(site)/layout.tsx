import './globals.css';
import { SiteSupport } from '@/components/SiteSupport';
import { API_URL } from '@/lib/config';

/** The download, scan, share and legal pages: the dark Tailwind look and the support chat. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      {children}
      <SiteSupport api={API_URL} />
    </div>
  );
}
