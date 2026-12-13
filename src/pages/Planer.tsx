import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/i18n/translations";
import planerHero from "@/assets/planer-hero-new.jpg";
import hieCaspian from "@/assets/pairing-hie-caspian.png.asset.json";
import heiFux from "@/assets/pairing-hei-fux.png.asset.json";
const Planer = () => {
  const {
    language
  } = useLanguage();
  const t = translations[language];
  return <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Image Section */}
        <div className="w-full flex justify-center bg-brand-dark-green">
          <img src={planerHero} alt={t.plans.heroAlt} className="w-full max-w-7xl object-contain" />
        </div>

        {/* Content Section */}
        <div className="bg-brand-dark-green">
          <div className="container mx-auto px-4 py-12 md:py-16 max-w-4xl">
            {/* Heading */}
            <h1 className="text-brand-gold text-3xl md:text-4xl mb-6 font-heading uppercase tracking-wide">{t.plans.title}</h1>

            <div className="space-y-12 mb-12">
              <section className="space-y-6">
                <p className="text-brand-gold font-body font-light leading-snug text-sm md:text-base">{t.plans.completedMating}</p>
                <img src={hieCaspian.url} alt={t.plans.completedMatingImageAlt} width={768} height={921} className="w-full max-w-lg h-auto rounded-lg" />
              </section>
              <section className="space-y-6">
                <p className="text-brand-gold font-body font-light leading-snug text-sm md:text-base">{t.plans.plannedMating}</p>
                <img src={heiFux.url} alt={t.plans.plannedMatingImageAlt} width={922} height={768} className="w-full max-w-lg h-auto rounded-lg" />
              </section>
            </div>

            {/* Intro Text */}
            <div className="text-brand-gold font-body font-light leading-snug text-sm md:text-base mb-12 space-y-2">
              <p>{t.plans.visitInfo}</p>
              <p>
                {t.plans.contactInfo}{" "}
                <a href="mailto:pi@tupplurens.se" className="underline hover:text-brand-gold/80">
                  pi@tupplurens.se
                </a>
              </p>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </div>;
};
export default Planer;