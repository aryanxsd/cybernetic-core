import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { unlockAudio, setMuted, isMuted, playBeep } from '@/lib/sfx';

const STORAGE_KEY = 'sfx-muted';

const SoundToggle = () => {
  const [muted, setMutedState] = useState(false);

  // Initialize from storage + unlock audio on first user gesture anywhere
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    const initial = stored === 'true';
    setMuted(initial);
    setMutedState(initial);

    const unlock = () => {
      unlockAudio();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const toggle = () => {
    unlockAudio();
    const next = !muted;
    setMuted(next);
    setMutedState(next);
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // ignore
    }
    if (!next) playBeep();
  };

  return (
    <button
      onClick={toggle}
      aria-label={muted ? 'Enable sound effects' : 'Mute sound effects'}
      title={muted ? 'Enable sound' : 'Mute sound'}
      className="fixed bottom-4 right-4 z-40 p-2 rounded-sm border border-border bg-background/80 backdrop-blur-sm text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
    >
      {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
    </button>
  );
};

export default SoundToggle;
