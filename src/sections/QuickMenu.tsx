import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { featured, links, projects } from "../data";

export type Action = { name: string; run: () => void };
const open = (url: string) => () => { window.location.href = url; };

export function QuickMenu({ sections, extra }: { sections: string[][]; extra: Action[] }) {
  const box = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState(""), [at, setAt] = useState(0);
  const all = useMemo<Action[]>(() => [
    ...sections.map(([id, label]) => ({ name: `Go to ${label}`, run: open(`#${id}`) })), ...extra,
    ...[...featured, ...projects].flatMap((p) => [...(p.live ? [{ name: `Open ${p.name}`, run: open(p.live) }] : []), ...(p.code ? [{ name: `${p.name} code`, run: open(p.code) }] : [])]),
    { name: "Résumé (PDF)", run: open(links.resume) }, { name: "GitHub", run: open(links.github) }, { name: "LinkedIn", run: open(links.linkedin) }, { name: "WhatsApp", run: open(links.whatsapp) }, { name: "Email", run: open(`mailto:${links.email}`) },
  ], [sections, extra]);
  const list = all.filter((a) => a.name.toLowerCase().includes(q.trim().toLowerCase()));
  const show = () => { setQ(""); setAt(0); box.current?.showModal(); };
  const pick = (a?: Action) => { if (!a) return; box.current?.close(); a.run(); };
  useEffect(() => {
    const on = (e: globalThis.KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (box.current?.open) box.current.close(); else show(); } };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  useEffect(() => { document.getElementById(`quick-${at}`)?.scrollIntoView?.({ block: "nearest" }); }, [at]);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (list.length) setAt((at + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length); }
    if (e.key === "Enter") { e.preventDefault(); pick(list[at]); }
  };
  return (
    <>
      <button type="button" onClick={show} aria-keyshortcuts="Control+K">Menu <kbd>Ctrl K</kbd></button>
      <dialog ref={box} className="quick" aria-label="Quick menu" onClick={(e) => { if (e.target === box.current) box.current.close(); }}>
        <input value={q} onChange={(e) => { setQ(e.target.value); setAt(0); }} onKeyDown={onKey} role="combobox" aria-expanded="true" aria-controls="quick-list" aria-activedescendant={list.length ? `quick-${at}` : undefined} aria-label="Search the site" placeholder="Search projects, links, sections" autoComplete="off" />
        <ul id="quick-list" role="listbox" aria-label="Results">{list.map((a, i) => <li key={a.name} id={`quick-${i}`} role="option" aria-selected={i === at} onMouseMove={() => setAt(i)} onClick={() => pick(a)}>{a.name}</li>)}</ul>
        {!list.length && <p>Nothing matches. Try "code" or "email".</p>}
      </dialog>
    </>
  );
}
