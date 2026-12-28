// Tout le contenu du site se modifie dans ce fichier.
export const profile = {
  name: "OGUI AGBO Charafath",
  title: "Développeuse Full Stack",
  subtitle: "Administration des Réseaux Informatiques",
  location: "Abomey-Calavi, Bénin",
  email: "charafath2022ogagbo@gmail.com",
  phone: "+229 01 51 72 18 18",
  phoneHref: "+2290151721818",
  whatsapp: "https://wa.me/2290151721818",
  github: "https://github.com/charafath",
  linkedin: "", // collez ici l'adresse de votre profil : le lien apparaîtra automatiquement
  cv: "/CV_Charafath_OGUI_AGBO.pdf",
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export type Category = "web" | "mobile" | "ia";
export type Project = {
  slug: string; name: string; categories: Category[]; kind: string; description: string;
  tech: string[]; features: string[]; url?: string; repo?: string; visual: "news" | "care" | "ids" | "mobile";
};

export const projects: Project[] = [
  { slug: "linvestisseur", name: "L'INVESTISSEUR", categories: ["web"], kind: "Plateforme média", visual: "news",
    description: "Plateforme numérique d'information économique consacrée à l'actualité économique, l'entrepreneuriat et le développement durable.",
    tech: ["Next.js", "React", "TypeScript", "Laravel", "PHP", "PostgreSQL"],
    features: ["Articles classés par rubriques", "Recherche", "Vidéos", "Newsletter", "Espaces publicitaires", "Interface multilingue en six langues", "Espaces et fonctionnalités dédiés à la plateforme média"],
    url: "https://linvestisseur.africa" },
  { slug: "solima", name: "SOLIMA – Solidarité Médicale pour l'Afrique", categories: ["web"], kind: "Solution à vocation sociale", visual: "care",
    description: "Application web qui donne de la visibilité à une association humanitaire et médicale intervenant entre la France et le Bénin, et facilite l'engagement des bénévoles et partenaires.",
    tech: ["Next.js", "React", "TypeScript", "Laravel", "PHP", "PostgreSQL"],
    features: ["Présentation de l'association", "Présentation des actions et missions", "Actualités", "Formulaires de candidature pour bénévoles", "Formulaires de partenariat", "Contact et newsletter"],
    url: "https://solima-fgv.vercel.app" },
  { slug: "ids", name: "Système intelligent de détection d'intrusion réseau", categories: ["ia"], kind: "Projet académique · Cybersécurité et IA", visual: "ids",
    description: "Projet de fin de formation consacré à la conception et à la mise en place d'un système intelligent de détection d'intrusion dans un réseau informatique.",
    tech: ["Python", "Scapy", "Pandas", "Scikit-learn", "Random Forest", "CICIDS2017"],
    features: ["Capture et analyse du trafic réseau", "Préparation et traitement des données", "Classification du trafic normal et des intrusions", "Détection assistée par intelligence artificielle", "Alertes par email"] },
  { slug: "azo", name: "AZO – Application mobile de mobilité", categories: ["mobile"], kind: "Expérience professionnelle · ANGI DSN PRO", visual: "mobile",
    description: "Participation au développement d'une application mobile dédiée à la mobilité et aux déplacements, lors de mon stage professionnel chez ANGI DSN PRO.",
    tech: ["React Native"],
    features: ["Conception et intégration d'interfaces mobiles", "Réalisation d'écrans", "Composants et navigation", "Participation au développement de l'application"] },
];

export const skills = [
  { title: "Développement frontend", items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "React Native"] },
  { title: "Développement backend", items: ["PHP", "Laravel", "API et logique applicative", "MySQL", "SQL"] },
  { title: "Réseaux et systèmes", items: ["Administration des réseaux informatiques", "Configuration des postes et équipements", "Connectivité réseau", "Support informatique", "Maintenance et diagnostic", "Cisco Packet Tracer", "GNS3"] },
  { title: "Cybersécurité et intelligence artificielle", items: ["Analyse du trafic réseau", "Détection d'intrusion", "Python", "Scapy", "Pandas", "Scikit-learn", "Random Forest"] },
  { title: "Outils et déploiement", items: ["Git", "GitHub", "Vercel", "Render"] },
];

export const experiences = [
  { company: "Fonds Arabo-Africain d'Investissement", role: "Stagiaire en Informatique de Gestion", period: "Octobre 2026 – présent", file: "fafi-2026",
    tasks: ["Utilisation du logiciel Microfinat++", "Surveillance de l'état et de la disponibilité des serveurs", "Vérification du fonctionnement des services et applications hébergés"] },
  { company: "ANGI DSN PRO SARL", role: "Stage professionnel – Développement Full Stack", period: "Octobre 2026 – Novembre 2026", file: "angi-2026",
    tasks: ["Participation au développement de l'application mobile AZO", "Conception et intégration des interfaces et écrans mobiles"] },
  { company: "FECECAM-BENIN", role: "Stage Support & Réseaux Informatiques", period: "Mars 2026 – Juin 2026", file: "fececam-2026",
    tasks: ["Diagnostic des problèmes de connectivité réseau", "Support technique aux employés", "Configuration des postes de travail et imprimantes", "Résolution des pannes courantes"] },
  { company: "FECECAM-BENIN", role: "Stage Support Informatique", period: "Mai 2025 – Juillet 2025", file: "fececam-2025",
    tasks: ["Assistance informatique", "Configuration des équipements", "Dépannage courant", "Participation à la mise en place d'une plateforme de publication d'annonces"] },
  { company: "FECECAM-BENIN", role: "Stage Support & Connectivité Réseau", period: "Août 2024 – Septembre 2024", file: "fececam-2024",
    tasks: ["Résolution des problèmes de connectivité", "Configuration des postes de travail", "Configuration réseau des imprimantes", "Assistance technique de premier niveau"] },
];
