import Link from "next/link";
export default function NotFound() {
  return <div className="section"><div className="wrap"><h1>Page introuvable</h1><p><Link className="btn primary" href="/">Retour à l&apos;accueil</Link></p></div></div>;
}
