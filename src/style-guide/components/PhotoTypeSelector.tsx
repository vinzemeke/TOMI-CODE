import type { PhotoType } from '../data/types';
import './PhotoTypeSelector.css';

interface PhotoTypeSelectorProps {
  selectedPhotoType: PhotoType | null;
  onSelectPhotoType: (type: PhotoType) => void;
  isEnabled: boolean;
}

const PHOTO_TYPE_OPTIONS: { value: PhotoType; label: string }[] = [
  { value: 'single', label: 'Single' },
  { value: 'couple', label: 'Couple' },
  { value: 'family', label: 'Family' },
];

export default function PhotoTypeSelector({
  selectedPhotoType,
  onSelectPhotoType,
  isEnabled,
}: PhotoTypeSelectorProps) {
  return (
    <div className={`photo-type-selector ${!isEnabled ? 'disabled' : ''}`}>
      <label className="selector-label">Photo Type</label>
      <div className="photo-type-options">
        {PHOTO_TYPE_OPTIONS.map((option) => (
          <button
            key={option.value}
            className={`photo-type-option ${
              selectedPhotoType === option.value ? 'selected' : ''
            }`}
            onClick={() => onSelectPhotoType(option.value)}
            disabled={!isEnabled}
            type="button"
            aria-pressed={selectedPhotoType === option.value}
            aria-disabled={!isEnabled}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
