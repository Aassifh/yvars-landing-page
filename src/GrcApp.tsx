import Nav from './components/Nav';
import Footer from './components/Footer';
import MobileCta from './components/MobileCta';
import SeoJsonLd from './components/SeoJsonLd';
import Faq from './components/Faq';
import Contact from './components/Contact';
import GrcHero from './components/grc/GrcHero';
import GrcLive from './components/grc/GrcLive';
import GrcProblem from './components/grc/GrcProblem';
import GrcHowItWorks from './components/grc/GrcHowItWorks';
import GrcSalesforce from './components/grc/GrcSalesforce';
import GrcDarija from './components/grc/GrcDarija';
import GrcUseCases from './components/grc/GrcUseCases';
import GrcSecurity from './components/grc/GrcSecurity';
import { useLocale } from './lib/LocaleContext';

export default function GrcApp() {
  const { copy } = useLocale();

  return (
    <>
      <SeoJsonLd />
      <a
        href="#probleme"
        className="absolute top-4 start-4 z-50 -translate-y-[220%] rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm focus-visible:translate-y-0"
      >
        {copy.grc.skip}
      </a>
      <Nav />
      <div id="top" className="relative z-10 pb-[calc(5.75rem+env(safe-area-inset-bottom))] md:pb-0">
        <main>
          <GrcHero />
          <GrcLive />
          <GrcProblem />
          <GrcHowItWorks />
          <GrcSalesforce />
          <GrcDarija />
          <GrcUseCases />
          <GrcSecurity />
          <Faq faq={copy.grc.faq} />
          <Contact content={copy.grc.contact} />
        </main>
        <Footer />
      </div>
      <MobileCta />
    </>
  );
}
