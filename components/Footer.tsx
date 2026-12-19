import { COMPANY, CONTACT_EMAIL, RELEASES_REPO } from '@/lib/config';
import { Logo } from './Nav';

export function Footer() {
  const cols = [
    { title: 'Product', links: [['Product tour', '/#product'], ['Security', '/security'], ['Pricing', '/#pricing'], ['Download', '/download'], ['Free GitHub check', '/scan']] },
    { title: 'Company', links: [[COMPANY.short, COMPANY.site], ['Contact us', `mailto:${CONTACT_EMAIL}`], ['Release notes', `https://github.com/${RELEASES_REPO}/releases`], ['FAQ', '/#faq']] },
    { title: 'Legal', links: [['Privacy policy', '/privacy'], ['Terms of service', '/terms'], ['Security Agreement', '/agreement'], ['Refund policy', '/refunds'], ['Cookies', '/cookies'], ['Data processing', '/dpa']] },
  ];
  return (
    <footer className="border-t border-white/[0.06] py-14">
      <div className="container-x grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
            The workspace for software teams: tickets checked by AI, chat, calls, clients and milestones, with every computer protected.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="text-sm font-semibold text-white">{c.title}</p>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([label, href]) => <li key={label}><a href={href} className="text-sm text-slate-500 hover:text-white">{label}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-x mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-slate-600">
        <span>© {new Date().getFullYear()} {COMPANY.name}, registered in {COMPANY.country}, company no. {COMPANY.number}. Registered office: {COMPANY.address}.</span>
        <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">{CONTACT_EMAIL}</a>
      </div>
    </footer>
  );
}
