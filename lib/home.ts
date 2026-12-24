import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Every style and script of the site is linked with a mark made from its content, so a browser that has an older copy
 * loads the new one. Without it, returning visitors saw a new page with the old styles.
 */
export const fresh = (html: string) =>
  html.replace(/(href|src)="(\/assets\/(?:site\/[\w.-]+\.(?:css|js)|[\w/.-]+\.css))"/g, (_all, attr, file) =>
    `${attr}="${file}?v=${createHash('sha256').update(readFileSync(join(process.cwd(), 'public', file))).digest('hex').slice(0, 10)}"`);

/**
 * The landing page's parts (content/home.html, split by its <!--@head-->, <!--@header-->... markers), read on every
 * render so edits show in dev. Other pages built on the same kit (the free repo check) reuse its header and footer.
 */
export function homeParts() {
  const html = fresh(readFileSync(join(process.cwd(), 'content/home.html'), 'utf8'));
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
