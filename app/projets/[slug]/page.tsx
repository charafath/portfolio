import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import Visual from "@/components/Visual";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <article className="section">
      <div className="wrap detail">
        <Link href="/#projets" className="back">← Tous les projets</Link>
        <p className="kind">{p.kind}</p>
        <h1>{p.name}</h1>
        <p className="lead">{p.description}</p>
        <Visual type={p.visual} label={p.name} />
        {p.slug === "ids" && <img className="capture" src="/captures/ids-remediation.png" alt="Journal des alertes et plan de remédiation du tableau de bord" />}
        <h2>Fonctionnalités</h2>
        <ul className="features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        {p.tech.length > 0 && <><h2>Technologies</h2><p>{p.tech.join(" · ")}</p></>}
        <div className="actions">
          {p.url && <a className="btn primary" href={p.url} target="_blank" rel="noopener noreferrer">Visiter le site ↗</a>}
          {p.repo && <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer">Code source ↗</a>}
          <Link className="btn" href="/#contact">Me contacter</Link>
        </div>
      </div>
    </article>
  );
}
