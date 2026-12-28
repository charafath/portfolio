"use client";
import { useState, type FormEvent } from "react";
import { profile } from "@/lib/data";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\n${d.get("name")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(d.get("subject")))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>Votre nom<input name="name" required autoComplete="name" /></label>
      <label>Sujet<input name="subject" required /></label>
      <label>Message<textarea name="message" rows={5} required /></label>
      <button className="btn primary" type="submit">Préparer l&apos;email</button>
      <p className="note" aria-live="polite">{sent ? `Votre messagerie devrait s'ouvrir : il reste à envoyer le message. Sinon, écrivez à ${profile.email}.` : "Ce formulaire ouvre votre messagerie avec le message pré-rempli. Rien n'est enregistré sur le site."}</p>
    </form>
  );
}
