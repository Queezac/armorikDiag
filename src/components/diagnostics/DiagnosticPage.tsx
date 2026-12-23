import VilleFaq from "@/components/villes/VilleFaq";
import styles from "@/components/villes/VillePage.module.css";
import { Diagnostic, diagnostics } from "@/lib/diagnostics";
import { villes } from "@/lib/villes";
import Link from "next/link";

const BASE_URL = "https://armorik-diagnostics.fr";

function DiagnosticJsonLd({ diagnostic }: { diagnostic: Diagnostic }) {
  const url = `${BASE_URL}/diagnostics/${diagnostic.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": diagnostic.nom,
        "name": diagnostic.h1,
        "description": diagnostic.metaDescription,
        "url": url,
        "areaServed": { "@type": "AdministrativeArea", "name": "Côtes-d'Armor" },
        "provider": { "@id": `${BASE_URL}/#business` },
      },
      {
        "@type": "FAQPage",
        "mainEntity": diagnostic.faq.map((item) => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": { "@type": "Answer", "text": item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Accueil", "item": BASE_URL },
          { "@type": "ListItem", "position": 2, "name": diagnostic.nom, "item": url },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function DiagnosticPage({ diagnostic }: { diagnostic: Diagnostic }) {
  const autres = diagnostics.filter((d) => d.slug !== diagnostic.slug);

  return (
    <main className={styles.page}>
      <DiagnosticJsonLd diagnostic={diagnostic} />

      <div className={styles.inner}>
        <nav aria-label="Fil d'Ariane" className={styles.breadcrumb}>
          <Link href="/">Accueil</Link> › <span>{diagnostic.nom}</span>
        </nav>

        <header className={styles.hero}>
          <h1>{diagnostic.h1}</h1>
          {diagnostic.intro.map((paragraphe) => (
            <p key={paragraphe}>{paragraphe}</p>
          ))}
          <div className={styles.ctaRow}>
            <a href="tel:0296132779" className={styles.btnContour}>02 96 13 27 79</a>
            <Link href="/#devis" className={styles.btnPlein}>DEVIS GRATUIT</Link>
          </div>
        </header>

        <section className={styles.carte} aria-label="L'essentiel">
          <h2>L&apos;essentiel</h2>
          <dl className={styles.resume}>
            {diagnostic.resume.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.valeur}</dd>
              </div>
            ))}
          </dl>
        </section>

        {diagnostic.sections.map((section) => (
          <section key={section.titre} className={styles.carte}>
            <h2>{section.titre}</h2>
            {section.paragraphes.map((paragraphe) => (
              <p key={paragraphe}>{paragraphe}</p>
            ))}
          </section>
        ))}

        <section aria-labelledby="faq-diagnostic">
          <h2 id="faq-diagnostic" className={styles.sectionTitre}>Questions fréquentes</h2>
          <VilleFaq items={diagnostic.faq} className={styles.faqBloc} />
        </section>

        <p className={styles.zones}>
          Nos autres diagnostics :{" "}
          {autres.map((d, i) => (
            <span key={d.slug}>
              {i > 0 && " · "}
              <Link href={`/diagnostics/${d.slug}`}>{d.nom}</Link>
            </span>
          ))}
          <br />
          Nous intervenons notamment à{" "}
          {Object.values(villes).map((ville, i) => (
            <span key={ville.slug}>
              {i > 0 && " · "}
              <Link href={`/${ville.slug}`}>{ville.nom}</Link>
            </span>
          ))}
          {diagnostic.sources.length > 0 && (
            <>
              <br />
              Sources officielles :{" "}
              {diagnostic.sources.map((source, i) => (
                <span key={source.url}>
                  {i > 0 && " · "}
                  <a href={source.url} target="_blank" rel="noopener noreferrer">{source.nom}</a>
                </span>
              ))}
            </>
          )}
        </p>
      </div>

      <section className={styles.bandeSombre}>
        <h2>Besoin d&apos;un diagnostic ?</h2>
        <p>
          Devis gratuit et sans engagement.
          <br />
          Diagnostiqueuse certifiée, assurée et indépendante, basée à Louannec.
        </p>
        <div className={styles.ctaRow}>
          <Link href="/#devis" className={styles.btnPlein}>DEMANDER UN DEVIS</Link>
          <a href="tel:0296132779" className={styles.btnContour}>02 96 13 27 79</a>
        </div>
      </section>
    </main>
  );
}
