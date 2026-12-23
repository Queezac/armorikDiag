import Blog from "@/components/home/Blog";
import DevisForm from "@/components/home/DevisForm";
import Diagnostics from "@/components/home/Diagnostics";
import Faq from "@/components/home/Faq";
import Services from "@/components/home/Services";
import ZonesInterventions from "@/components/home/ZonesInterventions";
import type { Metadata } from "next";
import Image from "next/image";

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: "https://armorik-diagnostics.fr" },
};

export default function Home() {
  return (
    <>
      <main>
        <img src="/assets/img/logoPremierePage.png" alt="Logo Armorik Diagnostics" className="logoAccueil" />

        <section className="hero" aria-labelledby="intro-title">
          <Image
            src="/assets/img/fondPremierePage.png"
            alt="Background Armorik Diagnostics"
            fill
            style={{ objectFit: "cover", objectPosition: "center", zIndex: -1 }}
            preload
            sizes="100vw"
          />
          <div className="presentation">
            <div className="carreRose">
              <a href="#devis" className="btn-carre">DEVIS GRATUIT</a>
              <a href="tel:0296132779" className="btn-carre">02 96 13 27 79</a>
            </div>
            <div className="presentation-container">
              <div className="presentation-text">
                <h1 id="intro-title" className="titre"><span className="rose">Diagnostiqueur immobilier</span> dans toutes les Côtes-d&apos;Armor</h1>
                <p>
                  Que vous vendez ou louez un bien immobilier, certains diagnostics immobiliers <br /> sont obligatoires.
                  Leur nature dépend de l’âge du bâtiment, de ses installations <br /> et du type de transaction.
                </p>
                <p>
                  <span className="rose">Armorik Diagnostics</span> vous accompagne avec réactivité et sérieux. <br />
                  Notre diagnostiqueuse certifiée réalise des expertises précises, indépendantes <br /> et conformes aux dernières réglementations,
                  afin de garantir la sécurité <br /> et la conformité de vos biens.
                </p>
              </div>
            </div>
          </div>
        </section>

        <hr className="ligneNoire1" aria-hidden="true" />

        <Diagnostics />

        <DevisForm />

        <hr className="ligneNoire2" aria-hidden="true" />

        <Services />

        <hr className="ligneNoire2" aria-hidden="true" />

        <Faq />

        <Blog />

        <ZonesInterventions />

      </main>
    </>
  );
}
