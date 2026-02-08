import type { StyleGuide } from '../data/types';
import type { Vibe, Season, PhotoType, Ethnicity } from '../data/types';
import PalettePhotos from './PalettePhotos';
import './ResultsDisplay.css';

interface ResultsDisplayProps {
  styleGuide: StyleGuide | null;
  vibe: Vibe | null;
  season: Season | null;
  photoType: PhotoType;
  ethnicity: Ethnicity | null;
}

export default function ResultsDisplay({
  styleGuide,
  vibe,
  season,
  photoType,
  ethnicity,
}: ResultsDisplayProps) {
  if (!styleGuide || !vibe || !season) {
    return null;
  }

  return (
    <div className="results-display">
      <div className="palette-section">
        <h2 className="palette-title">Your Color Palette</h2>
        <PalettePhotos
          vibe={vibe}
          season={season}
          photoType={photoType}
          ethnicity={ethnicity}
        />
        <div className="palette-swatches">
          {styleGuide.suggested_palette.map((color, index) => (
            <div key={index} className="palette-swatch">
              <div
                className="color-circle"
                style={{ backgroundColor: color }}
                aria-label={`Color: ${styleGuide.palette_names[index]}`}
              />
              <div className="color-info">
                <div className="color-name">{styleGuide.palette_names[index]}</div>
                <div className="color-hex">{color}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="advice-section">
        <h2 className="advice-title">Styling Advice</h2>
        <p className="advice-text">{styleGuide.styling_advice}</p>
      </div>
    </div>
  );
}
