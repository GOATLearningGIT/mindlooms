import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqAccordion } from "@/features/contact/FaqAccordion";
import { principles, processSteps, serviceFaqs, services } from "@/config/content";
import { site } from "@/config/site";

const DESCRIPTION =
  "Mindlooms is a software development company in Mumbai, India, building custom software, SaaS products, AI automation, web applications and immersive 3D websites for businesses and real estate developers.";

export const metadata = pageMetadata({
  title: "Software Development Company in Mumbai, India",
  description:
    "Mindlooms is a Mumbai software development company building custom software, SaaS products, AI automation, web apps and immersive 3D websites.",
  path: "/services",
});

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${site.url}/services#service`,
  name: "Software development services",
  serviceType: "Software development company",
  description: DESCRIPTION,
  provider: { "@id": `${site.url}/#organization` },
  areaServed: { "@type": "Country", name: "India" },
  url: `${site.url}/services`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Mindlooms software development services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.text },
    })),
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: serviceFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <PageHero
        eyebrow="Software development services"
        title="A software development company that builds its own products."
        lead={DESCRIPTION}
      >
        <ButtonLink href="/contact?interest=business-software">Discuss your project</ButtonLink>
        <ButtonLink href="/products" variant="secondary" arrow={false}>
          See our products
        </ButtonLink>
      </PageHero>

      <section data-theme="white" aria-labelledby="svc-title" className="section">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow">What we build</p>
                <h2 id="svc-title" data-fx="lines" className="mt-5 text-h2 font-semibold">
                  Software, AI and digital experiences, end to end.
                </h2>
              </div>
            </div>
            <ol data-fx="stagger" className="col-span-12 lg:col-span-8">
              {services.map((s, i) => (
                <li key={s.name} className="grid gap-2 border-t border-line py-6 last:border-b sm:grid-cols-[3rem_1fr] sm:gap-6">
                  <span className="mono-label pt-1 text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-h3 font-semibold">{s.name}</h3>
                    <p className="mt-2 max-w-[56ch] text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="why-title" className="section">
        <div className="wrap">
          <h2 id="why-title" data-fx="lines" className="max-w-3xl text-h2 font-semibold">
            How Mindlooms approaches software development.
          </h2>
          <ul data-fx="cards" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.slice(0, 4).map((p) => (
              <li key={p.title} className="rounded-md border border-line bg-surface p-5">
                <h3 className="font-display text-h4 font-semibold">{p.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
          <ol className="mt-4 grid gap-4 sm:grid-cols-3">
            {processSteps.map((s) => (
              <li key={s.n} className="rounded-md border border-line p-5">
                <p className="mono-label text-accent">{s.n}</p>
                <h3 className="mt-3 font-display text-h4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="svc-faq-title" className="section border-t border-line">
        <div className="wrap max-w-4xl">
          <h2 id="svc-faq-title" className="text-h2 font-semibold">
            Questions about working with Mindlooms
          </h2>
          <div className="mt-10">
            <FaqAccordion items={serviceFaqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Building something? Let's talk."
        text="Custom software, a SaaS product, AI automation or a website: tell us what you need."
        href="/contact?interest=business-software"
        label="Discuss your project"
      />
    </>
  );
}
