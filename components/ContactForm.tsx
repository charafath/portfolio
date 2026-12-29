"use client";
import { useState, type FormEvent } from "react";
import { profile } from "@/lib/data";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const channel = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") ?? "email";
    const d = new FormData(form);
    const [name, email, subject, message] = ["name", "email", "subject", "message"].map((k) => String(d.get(k) ?? "").trim());
    const text = `Bonjour, je suis ${name}.\n${subject}\n\n${message}`;

    if (channel === "whatsapp") {
      window.open(`${profile.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setStatus("WhatsApp s'ouvre avec votre message : appuyez sur Envoyer.");
      return;
    }
    if (channel === "linkedin") {
      const copy = navigator.clipboard?.writeText(text);
      window.open(profile.linkedin, "_blank", "noopener");
      try {
        if (!copy) throw new Error();
        await copy;
        setStatus("Message copié : sur LinkedIn, cliquez sur « Message », collez puis envoyez.");
      } catch {
        setStatus("Sur LinkedIn, cliquez sur « Message » et recopiez votre texte.");
      }
      return;
    }
    if (!email) {
      setStatus("Indiquez votre email pour que je puisse vous répondre.");
      (form.elements.namedItem("email") as HTMLInputElement).focus();
      return;
    }
    setBusy(true);
    setStatus("Envoi en cours…");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, _subject: `Portfolio : ${subject}`, message }),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== "true") throw new Error();
      form.reset();
      setStatus("Message envoyé, merci !");
    } catch {
      setStatus(`L'envoi a échoué. Écrivez-moi à ${profile.email} ou utilisez WhatsApp.`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Votre nom<input name="name" required autoComplete="name" /></label>
      <label>Votre email<input name="email" type="email" autoComplete="email" /></label>
      <label>Sujet<input name="subject" required /></label>
      <label>Message<textarea name="message" rows={5} required /></label>
      <button className="btn primary" type="submit" value="email" disabled={busy}>Envoyer par email</button>
      <button className="btn" type="submit" value="whatsapp">Continuer sur WhatsApp</button>
      {profile.linkedin && <button className="btn" type="submit" value="linkedin">Continuer sur LinkedIn</button>}
      <p className="note" aria-live="polite">{status || "Choisissez comment me contacter. L'envoi par email passe par le service FormSubmit."}</p>
    </form>
  );
}
