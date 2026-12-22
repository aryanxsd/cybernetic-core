import { useState, type FormEvent } from "react";
import { Engineer } from "../art/Engineer";
import { links } from "../data";
import { useInView } from "../lib/useInView";

export const mailto = (name: string, message: string) =>
  `mailto:${links.email}?subject=${encodeURIComponent(`Message from ${name}`)}&body=${encodeURIComponent(message)}`;

export function Contact() {
  const ref = useInView<HTMLElement>();
  const [note, setNote] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.location.href = mailto(String(f.get("name")), String(f.get("message")));
    setNote("Your email app should open with the message ready. Press send there.");
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(links.email); setNote("Email address copied."); }
    catch { setNote(`Couldn't copy. The address is ${links.email}`); }
  };
  return (
    <section id="contact" ref={ref} className="band plum contact">
      <Engineer pose="wave" />
      <div>
        <h2>Come say hello</h2>
        <p>Hiring for AI backend, platform or full-stack work? Write to me.</p>
        <p className="mail"><a href={`mailto:${links.email}`}>{links.email}</a></p>
        <div className="row"><button type="button" className="btn ghost" onClick={copy}>Copy email</button><a className="btn ghost" href={links.linkedin}>LinkedIn</a><a className="btn ghost" href={links.whatsapp}>WhatsApp</a><a className="btn ghost" href={links.resume}>Résumé (PDF)</a></div>
      </div>
      <form onSubmit={submit}>
        <label htmlFor="name">Your name</label><input id="name" name="name" required autoComplete="name" />
        <label htmlFor="message">Message</label><textarea id="message" name="message" rows={4} required />
        <button type="submit" className="btn">Write in my email app</button>
        <p role="status">{note}</p>
      </form>
    </section>
  );
}
