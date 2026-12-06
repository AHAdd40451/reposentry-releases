import type { Metadata } from 'next';
import { Watch } from '@/components/Watch';

// One page serves every share link: the web server sends /v/<id> here and the page reads the id from the address.
export const metadata: Metadata = {
  title: 'Video · RepoSentry',
  description: 'A video recorded with RepoSentry.',
  robots: { index: false, follow: false },
};

export default function VideoPage() {
  return <Watch />;
}
