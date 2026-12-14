import { useLocale } from '../lib/LocaleContext';
import { grcHref, homeHref, isGrcPage, panelHref, sectionHref } from '../lib/site';
import Logo from './Logo';

export default function Footer() {
  const { copy } = useLocale();
  const grc = isGrcPage();
  const researchLinks = [
    { href: sectionHref('#produit'), label: copy.nav.product },
    { href: sectionHref('#cas-usage'), label: copy.nav.useCases },
    { href: sectionHref('#pour-qui'), label: copy.nav.audience },
    { href: sectionHref('#pourquoi'), label: copy.nav.why },
    { href: sectionHref('#faq'), label: copy.nav.faq },
    { href: sectionHref('#a-propos'), label: copy.nav.about },
    { href: panelHref(), label: copy.nav.participate },
    { href: grcHref(), label: copy.footer.grc },
    { href: sectionHref('#contact'), label: copy.nav.cta },
  ] as const;
  const grcLinks = [
    { href: '#probleme', label: copy.grc.nav.problem },
    { href: '#fonctionnement', label: copy.grc.nav.how },
    { href: '#salesforce', label: copy.grc.nav.salesforce },
    { href: '#darija', label: copy.grc.nav.darija },
    { href: '#cas-crc', label: copy.grc.nav.useCases },
    { href: '#securite', label: copy.grc.nav.security },
    { href: '#faq', label: copy.grc.nav.faq },
    { href: './', label: copy.grc.nav.research },
    { href: '#contact', label: copy.grc.cta },
  ] as const;
  const links = grc ? grcLinks : researchLinks;

  return (
    <footer className="border-t border-border py-12 lg:py-16">
      <div className="page-shell flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo className="h-8 w-auto" />
            <p className="wordmark text-sm font-semibold tracking-tight text-foreground">YVARS</p>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            {grc ? copy.grc.footerBlurb : copy.footer.blurb}
          </p>
        </div>
        <nav aria-label={copy.a11y.footer} className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 cursor-pointer items-center text-sm font-medium text-muted transition-colors duration-200 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="page-shell mt-8 flex items-center justify-between gap-4">
        <p className="text-xs text-muted">{copy.footer.copyright}</p>
        <a
          href={homeHref()}
          className="cursor-pointer text-xs font-medium text-muted transition-colors duration-200 hover:text-foreground"
        >
          {copy.footer.top}
        </a>
      </div>
    </footer>
  );
}
