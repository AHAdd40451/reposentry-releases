import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The landing page's parts (content/home.html, split by its <!--@head-->, <!--@header-->... markers), read on every
 * render so edits show in dev. Other pages built on the same kit (the free repo check) reuse its header and footer.
 */
export function homeParts() {
  const html = readFileSync(join(process.cwd(), 'content/home.html'), 'utf8');
  const parts: Record<string, string> = {};
  const bits = html.split(/<!--@(\w+)-->/);
  for (let i = 1; i < bits.length; i += 2) parts[bits[i]] = bits[i + 1];
  return (name: string) => parts[name] ?? '';
}

/**
 * A home page part on another page: its in-page links ("#pricing") go to those parts of the home page, and the logo
 * goes home. The skip link keeps pointing at this page's own main.
 */
export const elsewhere = (html: string) =>
  html
    .replace(/(class="nav__logo" href=)"#top"/, '$1"/"')
    .replace(/href="#(?!top")([\w-]+)"/g, 'href="/#$1"');

/** One section of the home page by its id, to show it on a page of its own. */
export function homeSection(main: string, id: string) {
  const start = main.search(new RegExp(`<section [^>]*id="${id}"`));
  const end = main.indexOf('</section>', start);
  if (start < 0 || end < 0) throw new Error(`The home page has no section "${id}".`);
  return main.slice(start, end + '</section>'.length);
}
