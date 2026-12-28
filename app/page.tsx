import { experiences, profile, skills } from "@/lib/data";
import Projects from "@/components/Projects";
import ContactForm from "@/components/ContactForm";

// Fichiers présents dans public/attestations/
const attestations = (process.env.NEXT_PUBLIC_ATTESTATIONS ?? "").split(",");
const attestation = (key: string) => attestations.find((f) => f.slice(0, f.lastIndexOf(".")).toLowerCase() === key);

const Cv = () => <a className="btn" href={profile.cv} download>Télécharger mon CV</a>;

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{profile.location}</p>
            <h1>OGUI AGBO <em>Charafath</em></h1>
            <p className="role">{profile.title}<span>{profile.subtitle}</span></p>
            <p className="lead">Je conçois et développe des solutions numériques modernes, performantes et adaptées aux besoins des utilisateurs et des organisations. Mon parcours associe développement web, systèmes d&apos;information, réseaux informatiques et sécurité numérique.</p>
            <div className="actions"><a className="btn light" href="#projets">Découvrir mes projets →</a><Cv /><a className="btn ghost" href="#contact">Me contacter</a></div>
          </div>
          <div className="stage" aria-hidden="true">
            <div className="monogram">CO</div>
            <div className="editor">
              <div className="editor-bar"><i /><i /><i /><span>profil.ts</span></div>
              <pre><code><b>const</b> charafath = {"{"}{"\n"}  role: <s>&quot;Développeuse Full Stack&quot;</s>,{"\n"}  web: [<s>&quot;Next.js&quot;</s>, <s>&quot;Laravel&quot;</s>],{"\n"}  mobile: [<s>&quot;React Native&quot;</s>],{"\n"}  securite: [<s>&quot;Scapy&quot;</s>, <s>&quot;Random Forest&quot;</s>],{"\n"}{"}"};</code></pre>
            </div>
            <div className="chip c1">Réseaux &amp; systèmes</div>
            <div className="chip c2">Cybersécurité &amp; IA</div>
          </div>
        </div>
        <ul className="wrap pillars">
          <li><strong>Web</strong>Next.js · React · Laravel</li>
          <li><strong>Mobile</strong>React Native</li>
          <li><strong>Réseaux</strong>Cisco Packet Tracer · GNS3</li>
          <li><strong>Sécurité</strong>Détection d&apos;intrusion par IA</li>
        </ul>
      </section>

      <section id="apropos" className="section">
        <div className="wrap split">
          <h2>À propos</h2>
          <div className="prose">
            <p className="big">Titulaire d&apos;une Licence professionnelle en Informatique de Gestion, spécialité Administration des Réseaux Informatiques, j&apos;ai développé des compétences en support informatique, maintenance, administration réseau, développement web et sécurité informatique.</p>
            <p>À travers mes stages, mes projets académiques et mes applications développées et déployées, j&apos;ai acquis une expérience pratique dans la conception et la mise en œuvre de solutions numériques.</p>
            <p>Je m&apos;intéresse particulièrement à la création d&apos;applications utiles, à l&apos;amélioration des systèmes d&apos;information et à la sécurité des infrastructures informatiques.</p>
          </div>
        </div>
      </section>

      <section id="competences" className="section alt">
        <div className="wrap split">
          <h2>Compétences</h2>
          <dl className="skills">{skills.map((s) => <div key={s.title}><dt>{s.title}</dt><dd><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul></dd></div>)}</dl>
        </div>
      </section>

      <section id="projets" className="section">
        <div className="wrap"><h2>Projets</h2><Projects /></div>
      </section>

      <section id="experiences" className="section alt">
        <div className="wrap split">
          <h2>Expériences professionnelles</h2>
          <ol className="timeline">{experiences.map((e) => <li key={e.company + e.period}><p className="kind">{e.period}</p><h3>{e.role}</h3><p className="company">{e.company}</p><ul>{e.tasks.map((t) => <li key={t}>{t}</li>)}</ul>{attestation(e.file) && <a className="btn proof" href={`/attestations/${attestation(e.file)}`} target="_blank" rel="noopener noreferrer">Voir l&apos;attestation</a>}</li>)}</ol>
        </div>
      </section>

      <section id="formation" className="section">
        <div className="wrap split">
          <h2>Formation</h2>
          <div>
            <p className="kind">2026</p>
            <h3>Licence professionnelle en Informatique de Gestion</h3>
            <p>Option Administration des Réseaux Informatiques<br />ENEAM – Université d&apos;Abomey-Calavi · Mention Bien</p>
            <h3 className="sub">Formations complémentaires en cybersécurité</h3>
            <ul className="features">
              <li>Sensibilisation à la cybersécurité – CyberSpector, score 100 %, novembre 2026</li>
              <li>Participation à la conférence OWASP Cotonou sur l&apos;intelligence artificielle générative et la cybersécurité, décembre 2025</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="wrap split">
          <div>
            <h2>Contact</h2>
            <p>Une opportunité, un projet ? Échangeons.</p>
            <ul className="contacts">
              <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><span>Téléphone</span><a href={`tel:${profile.phoneHref}`}>{profile.phone}</a></li>
              <li><span>WhatsApp</span><a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">Envoyer un message</a></li>
              <li><span>GitHub</span><a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/charafath</a></li>
              {profile.linkedin && <li><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">Mon profil</a></li>}
              <li><span>Localisation</span>{profile.location}</li>
            </ul>
            <div className="actions"><a className="btn light" href={`mailto:${profile.email}`}>Envoyer un email</a><Cv /></div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
