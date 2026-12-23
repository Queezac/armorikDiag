import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { ToastProvider } from "@/context/ToastProvider";
import { diagnostics } from "@/lib/diagnostics";
import { villes } from "@/lib/villes";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  weight: ['300', '400', '700'],
  subsets: ["latin"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://armorik-diagnostics.fr"),
  title: "Diagnostiqueur immobilier Côtes-d'Armor (22) – Lannion | Armorik Diagnostics",
  description: "Armorik Diagnostics : diagnostiqueur immobilier basé à Louannec, intervenant à Lannion, Perros-Guirec et dans toutes les Côtes-d'Armor (22). Rapide, fiable et certifié.",
  keywords: "diagnostic immobilier Lannion, DPE Louannec, diagnostiqueur immobilier 22700, audit énergétique Côtes-d'Armor, diagnostic immobilier Côtes-d'Armor, DPE Saint-Brieuc, diagnostic immobilier Guingamp, diagnostic amiante Perros-Guirec, diagnostic immobilier vente location",
  openGraph: {
    title: "Armorik Diagnostics - Expert en diagnostics immobiliers",
    description: "Découvrez nos services de diagnostics immobiliers obligatoires et certifié. Contactez-nous pour un devis rapide.",
    url: "https://armorik-diagnostics.fr",
    siteName: "Armorik Diagnostics",
    images: [
      {
        url: "/assets/img/logo1.png",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
        <link rel="shortcut icon" href="/favicon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "@id": "https://armorik-diagnostics.fr/#business",
              "name": "Armorik Diagnostics",
              "alternateName": "Armorik Diagnostics Immobilier",
              "image": "https://armorik-diagnostics.fr/assets/img/logo1.png",
              "logo": "https://armorik-diagnostics.fr/assets/img/logo1.png",
              "url": "https://armorik-diagnostics.fr",
              "telephone": "+33296132779",
              "email": "contact@armorik-diagnostics.fr",
              "sameAs": [
                "https://www.facebook.com/profile.php?id=61588626631757",
                "https://www.linkedin.com/in/virginie-le-noa-pellaé-58b390194/"
              ],
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "4 Route de Tréguier",
                "addressLocality": "Louannec",
                "postalCode": "22700",
                "addressCountry": "FR"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 48.793989,
                "longitude": -3.411082
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Services de diagnostics immobiliers",
                "itemListElement": diagnostics.map((d) => ({
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": d.nom,
                    "url": `https://armorik-diagnostics.fr/diagnostics/${d.slug}`
                  }
                }))
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "09:00",
                  "closes": "12:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "14:00",
                  "closes": "18:00"
                }
              ],
              "areaServed": [
                { "@type": "City", "name": "Louannec" },
                { "@type": "City", "name": "Lannion" },
                { "@type": "City", "name": "Perros-Guirec" },
                { "@type": "City", "name": "Trébeurden" },
                { "@type": "City", "name": "Trégastel" },
                { "@type": "City", "name": "Tonquédec" },
                { "@type": "City", "name": "Cavan" },
                { "@type": "City", "name": "Rospez" },
                { "@type": "City", "name": "Quemperven" },
                { "@type": "City", "name": "Lanvellec" },
                { "@type": "City", "name": "Locquirec" },
                { "@type": "City", "name": "Pleumeur-Bodou" },
                { "@type": "City", "name": "Pleubian" },
                { "@type": "City", "name": "Pleudaniel" },
                { "@type": "City", "name": "Ploulec'h" },
                { "@type": "City", "name": "Saint-Quay-Perros" },
                { "@type": "City", "name": "Penvénan" },
                { "@type": "City", "name": "Trélévern" },
                { "@type": "City", "name": "Bégard" },
                { "@type": "City", "name": "Plestin-les-Grèves" },
                { "@type": "City", "name": "Ploumilliau" },
                { "@type": "City", "name": "Morlaix" },
                { "@type": "City", "name": "Saint-Brieuc" },
                { "@type": "City", "name": "Guingamp" },
                { "@type": "City", "name": "Paimpol" },
                { "@type": "City", "name": "Dinan" },
                { "@type": "City", "name": "Lamballe-Armor" },
                { "@type": "City", "name": "Loudéac" },
                { "@type": "Place", "name": "Trégor" },
                { "@type": "AdministrativeArea", "name": "Côtes-d'Armor" }
              ]
            })
          }}
        />
      </head>
      <body className={roboto.className}>
        <ToastProvider>
          <Navbar />
          {children}
          <Footer villes={Object.values(villes).map(({ slug, nom }) => ({ slug, nom }))} />
        </ToastProvider>
      </body>
    </html>
  );
}
