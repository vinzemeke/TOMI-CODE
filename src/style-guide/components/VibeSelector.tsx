import type { Vibe } from '../data/types';
import { VIBE_OPTIONS } from '../data/styleGuideData';
import './VibeSelector.css';

interface VibeSelectorProps {
  selectedVibe: Vibe | null;
  onSelectVibe: (vibe: Vibe) => void;
}

export default function VibeSelector({
  selectedVibe,
  onSelectVibe,
}: VibeSelectorProps) {
  return (
    <div className="vibe-selector">
      <label className="selector-label">Choose Your Vibe</label>
      <div className="vibe-options">
        {VIBE_OPTIONS.map((vibe) => (
          <button
            key={vibe}
            className={`vibe-option ${selectedVibe === vibe ? 'selected' : ''}`}
            onClick={() => onSelectVibe(vibe)}
            type="button"
            aria-pressed={selectedVibe === vibe}
          >
            {vibe}
          </button>
        ))}
      </div>
    </div>
  );
}
