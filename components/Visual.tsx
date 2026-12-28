import type { Project } from "@/lib/data";

// Capture réelle si elle existe dans public/captures/, sinon illustration.
export default function Visual({ type, label }: { type: Project["visual"]; label: string }) {
  const file = { news: "linvestisseur.png", care: "solima.png", mobile: "azo.png", ids: "ids.png" }[type];
  if ((process.env.NEXT_PUBLIC_CAPTURES ?? "").split(",").includes(file)) {
    return (
      <div className={`visual v-${type}`}>
        <img className={type === "mobile" ? "shot tall" : "shot"} src={`/captures/${file}`} alt={`Capture d'écran : ${label}`} />
      </div>
    );
  }
  return (
    <div className={`visual v-${type}`} role="img" aria-label={`Illustration d'interface : ${label}`}>
      {type === "mobile" ? (
        <div className="phone">
          <div className="notch" />
          <strong>AZO</strong>
          <svg viewBox="0 0 160 170" className="map">
            <path d="M0 40H160M0 100H160M0 145H160M35 0V170M105 0V170" stroke="#fff" strokeWidth="9" />
            <path d="M35 145V100H105V40" stroke="#1d3f73" strokeWidth="5" fill="none" strokeLinecap="round" />
            <circle cx="35" cy="145" r="8" fill="#0f2342" /><circle cx="105" cy="40" r="9" fill="#4a72a8" stroke="#fff" strokeWidth="3" />
          </svg>
          <span className="line" /><span className="line short" /><span className="cta">Mobilité &amp; déplacements</span>
        </div>
      ) : (
        <div className="window">
          <div className="window-bar"><i /><i /><i /><span>{type === "news" ? "linvestisseur.africa" : type === "care" ? "solima-fgv.vercel.app" : "Analyse du trafic réseau"}</span></div>
          {type === "news" && (
            <div className="screen">
              <p className="logo">L&apos;INVESTISSEUR</p>
              <p className="menu"><b>Économie</b><span>Entrepreneuriat</span><span>Développement durable</span></p>
              <div className="cols"><div className="feature">L&apos;actualité économique</div><div className="stack"><span /><span /><span /></div></div>
              <div className="trio"><span /><span /><span /></div>
            </div>
          )}
          {type === "care" && (
            <div className="screen">
              <p className="logo">SOLIMA</p>
              <div className="banner"><p>Solidarité Médicale pour l&apos;Afrique</p><em>Devenir bénévole</em></div>
              <div className="trio cards"><span>Actions</span><span>Missions</span><span>Actualités</span></div>
            </div>
          )}
          {type === "ids" && (
            <div className="screen dark">
              <svg viewBox="0 0 300 110">
                <path d="M0 85L30 74L55 82L85 55L112 70L140 66L170 18L195 72L225 60L255 68L300 45V110H0Z" fill="#4a72a8" opacity=".28" />
                <path d="M0 85L30 74L55 82L85 55L112 70L140 66L170 18L195 72L225 60L255 68L300 45" stroke="#9fc0ee" strokeWidth="2.5" fill="none" />
                <circle cx="170" cy="18" r="6" fill="#fff" />
              </svg>
              <p className="log alert"><b>Intrusion détectée</b><span>alerte par email</span></p>
              <p className="log"><b>Trafic normal</b><span>Random Forest</span></p>
              <p className="log"><b>Trafic normal</b><span>Scapy</span></p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
