import type { Ethnicity } from '../data/types';
import './EthnicitySelector.css';

const ETHNICITY_OPTIONS: Ethnicity[] = [
  'African/Black',
  'Asian',
  'Latino/Hispanic',
  'White/Caucasian',
  'Middle Eastern',
  'Mixed/Multi-racial',
];

interface EthnicitySelectorProps {
  selectedEthnicity: Ethnicity | null;
  onSelectEthnicity: (ethnicity: Ethnicity | null) => void;
  isEnabled: boolean;
}

export default function EthnicitySelector({
  selectedEthnicity,
  onSelectEthnicity,
  isEnabled,
}: EthnicitySelectorProps) {
  const handleClick = (ethnicity: Ethnicity) => {
    // Toggle: if already selected, deselect (set to null)
    if (selectedEthnicity === ethnicity) {
      onSelectEthnicity(null);
    } else {
      onSelectEthnicity(ethnicity);
    }
  };

  return (
    <div className={`ethnicity-selector ${!isEnabled ? 'disabled' : ''}`}>
      <label className="selector-label">
        Ethnicity <span className="optional-label">(Optional)</span>
      </label>
      <div className="ethnicity-options">
        {ETHNICITY_OPTIONS.map((ethnicity) => (
          <button
            key={ethnicity}
            className={`ethnicity-option ${
              selectedEthnicity === ethnicity ? 'selected' : ''
            }`}
            onClick={() => handleClick(ethnicity)}
            disabled={!isEnabled}
            type="button"
            aria-pressed={selectedEthnicity === ethnicity}
            aria-disabled={!isEnabled}
          >
            {ethnicity}
          </button>
        ))}
      </div>
    </div>
  );
}
