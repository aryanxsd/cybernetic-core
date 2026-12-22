import { useState } from "react";

const colours = [["White", "#e9ecee"], ["Mint", "#3fd597"], ["Blue", "#4d7dff"], ["Black", "#23272d"]];

export function Wardrobe() {
  const [on, setOn] = useState("White");
  const pick = async (name: string, colour: string) => {
    setOn(name);
    (await import("../three/Engineer3D")).wear(colour);
  };
  return <>{colours.map(([name, c]) => <button key={name} type="button" className="swatch" aria-label={`${name} hoodie`} aria-pressed={on === name} style={{ background: c }} onClick={() => pick(name, c)} />)}</>;
}
