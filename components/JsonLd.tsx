import { graph } from '@/lib/seo';

/** Structured data for search engines (schema.org). */
export const JsonLd = ({ items }: { items: object[] }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph(...items) }} />;
