import './globals.css';
import { SiteSupport } from '@/components/SiteSupport';

const API = process.env.NEXT_PUBLIC_API_URL || 'https://api.reposentry.coderivals.ltd';

/** The download, scan, share and legal pages: the dark Tailwind look and the support chat. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      {children}
      <SiteSupport api={API} />
    </div>
  );
}
