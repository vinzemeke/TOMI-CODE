import type { Season } from '../data/types';
import { SEASON_OPTIONS } from '../data/styleGuideData';
import './SeasonSelector.css';

interface SeasonSelectorProps {
  selectedSeason: Season | null;
  onSelectSeason: (season: Season) => void;
  isEnabled: boolean;
}

export default function SeasonSelector({
  selectedSeason,
  onSelectSeason,
  isEnabled,
}: SeasonSelectorProps) {
  return (
    <div className={`season-selector ${!isEnabled ? 'disabled' : ''}`}>
      <label className="selector-label">Choose Your Season</label>
      <div className="season-options">
        {SEASON_OPTIONS.map((season) => (
          <button
            key={season}
            className={`season-option ${
              selectedSeason === season ? 'selected' : ''
            }`}
            onClick={() => onSelectSeason(season)}
            disabled={!isEnabled}
            type="button"
            aria-pressed={selectedSeason === season}
            aria-disabled={!isEnabled}
          >
            {season}
          </button>
        ))}
      </div>
    </div>
  );
}
