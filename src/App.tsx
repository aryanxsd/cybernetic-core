import { useEffect, useMemo, useState } from "react";
import { links } from "./data";
import { setSound } from "./lib/sfx";
import { Hero } from "./sections/Hero";
import { Labs } from "./sections/Labs";
import { Work } from "./sections/Work";
import { Projects } from "./sections/Projects";
import { JobFit } from "./sections/JobFit";
import { QuickMenu } from "./sections/QuickMenu";
import { Skills } from "./sections/Skills";
import { Story } from "./sections/Story";
import { Contact } from "./sections/Contact";

const nav = [["labs", "How it works"], ["work", "Work"], ["projects", "Projects"], ["skills", "Skills"], ["fit", "Job fit"], ["story", "Story"], ["contact", "Contact"]];

export default function App() {
  const [motion, setMotion] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [sound, setSoundOn] = useState(false);
  useEffect(() => { document.documentElement.classList.toggle("still", !motion); }, [motion]);
  useEffect(() => { setSound(sound); }, [sound]);
  const extra = useMemo(() => [{ name: "Turn motion on or off", run: () => setMotion((m) => !m) }, { name: "Turn sound on or off", run: () => setSoundOn((s) => !s) }], []);
  return (
    <>
      <a className="skip" href="#labs">Skip to content</a>
      <header className="top">
        <a className="brand" href="#top">Priyanshu Aryan</a>
        <nav aria-label="Sections">{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <div className="switches">
          <QuickMenu sections={nav} extra={extra} />
          <button type="button" aria-pressed={sound} onClick={() => setSoundOn(!sound)}>Sound {sound ? "on" : "off"}</button>
          <button type="button" aria-pressed={motion} onClick={() => setMotion(!motion)}>Motion {motion ? "on" : "off"}</button>
        </div>
      </header>
      <main>
        <Hero motion={motion} /><Labs motion={motion} /><Work motion={motion} /><Projects motion={motion} /><Skills motion={motion} /><JobFit motion={motion} /><Story motion={motion} /><Contact motion={motion} />
      </main>
      <footer>
        <span>Priyanshu Aryan, Bengaluru</span>
        <a href={links.github}>GitHub</a><a href={links.linkedin}>LinkedIn</a><a href={links.resume}>Résumé</a>
      </footer>
    </>
  );
}
