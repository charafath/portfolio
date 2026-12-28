"use client";
import Link from "next/link";
import { useState } from "react";

const links = [["apropos", "À propos"], ["competences", "Compétences"], ["projets", "Projets"], ["experiences", "Expériences"], ["formation", "Formation"], ["contact", "Contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>Charafath<span> OGUI AGBO</span></Link>
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Fermer" : "Menu"}</button>
        <nav id="menu" className={open ? "open" : ""} aria-label="Navigation principale">
          {links.map(([id, label]) => <Link key={id} href={`/#${id}`} onClick={() => setOpen(false)}>{label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
