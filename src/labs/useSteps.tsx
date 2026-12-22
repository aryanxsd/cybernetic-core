import { useEffect, useState } from "react";

export function useSteps(count: number, motion: boolean, ms = 2600) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = step >= count - 1;
  useEffect(() => {
    if (!playing) return;
    if (last) return setPlaying(false);
    const t = window.setTimeout(() => setStep((s) => s + 1), motion ? ms : ms + 1400);
    return () => clearTimeout(t);
  }, [playing, step, last, motion, ms]);
  const controls = (
    <div className="row controls">
      <button type="button" className="btn" onClick={() => { if (last) setStep(0); setPlaying(!playing); }}>{playing ? "Pause" : last ? "Play again" : "Play"}</button>
      <button type="button" className="btn ghost" disabled={step === 0} onClick={() => { setPlaying(false); setStep(step - 1); }}>Back</button>
      <button type="button" className="btn ghost" disabled={last} onClick={() => { setPlaying(false); setStep(step + 1); }}>Next</button>
      <span className="count">Step {step + 1} of {count}</span>
    </div>
  );
  return { step, setStep, controls };
}
