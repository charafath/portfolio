import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/source-serif-4";
import "./globals.css";
import Header from "@/components/Header";
import { profile, siteUrl } from "@/lib/data";

const description = "Portfolio d'OGUI AGBO Charafath, développeuse Full Stack et administratrice des réseaux informatiques à Abomey-Calavi, Bénin.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} – Développeuse Full Stack et Réseaux`, template: `%s | ${profile.name}` },
  description,
  openGraph: { title: `${profile.name} – Développeuse Full Stack`, description, locale: "fr_FR", type: "website" },
};

const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: "Développeuse Full Stack", email: `mailto:${profile.email}`, sameAs: [profile.github, profile.linkedin].filter(Boolean), address: { "@type": "PostalAddress", addressLocality: "Abomey-Calavi", addressCountry: "BJ" } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#contenu">Aller au contenu</a>
        <Header />
        <main id="contenu">{children}</main>
        <footer className="footer"><div className="wrap"><span>© 2026 {profile.name}</span><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={`mailto:${profile.email}`}>Email</a></div></footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
