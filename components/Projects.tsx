"use client";
import Link from "next/link";
import { useState } from "react";
import { projects, type Category } from "@/lib/data";
import Visual from "./Visual";

const filters: [Category | "tous", string][] = [["tous", "Tous"], ["web", "Web"], ["mobile", "Mobile"], ["ia", "IA & Cybersécurité"]];

export default function Projects() {
  const [filter, setFilter] = useState<Category | "tous">("tous");
  const shown = projects.filter((p) => filter === "tous" || p.categories.includes(filter));
  return (
    <>
      <div className="filters" role="group" aria-label="Filtrer les projets">
        {filters.map(([key, label]) => <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>)}
      </div>
      <div className="projects">
        {shown.map((p) => (
          <article key={p.slug} className="project">
            <Visual type={p.visual} label={p.name} />
            <div>
              <p className="kind">{p.kind}</p>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <ul className="features">{p.features.slice(0, 4).map((f) => <li key={f}>{f}</li>)}</ul>
              {p.tech.length > 0 && <p className="tech">{p.tech.join(" · ")}</p>}
              <div className="actions">
                <Link className="btn primary" href={`/projets/${p.slug}/`}>Voir le projet</Link>
                {p.url && <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">Visiter le site ↗</a>}
                {p.repo && <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer">Code source ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
