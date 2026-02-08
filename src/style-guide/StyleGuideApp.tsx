import { useState } from 'react';
import type { Vibe, Season, PhotoType, Ethnicity } from './data/types';
import { findStyleGuide } from './utils/styleGuideLogic';
import { ThemeProvider } from './utils/ThemeContext';
import HeroSection from './components/HeroSection';
import VibeSelector from './components/VibeSelector';
import EthnicitySelector from './components/EthnicitySelector';
import SeasonSelector from './components/SeasonSelector';
import PhotoTypeSelector from './components/PhotoTypeSelector';
import ResultsDisplay from './components/ResultsDisplay';
import UniversalRules from './components/UniversalRules';
import LeadCaptureForm from './components/LeadCaptureForm';
import CTASection from './components/CTASection';
import ThemeToggle from './components/ThemeToggle';
import './styles/styleGuide.css';

export default function StyleGuideApp() {
  const [selectedVibe, setSelectedVibe] = useState<Vibe | null>(null);
  const [selectedEthnicity, setSelectedEthnicity] = useState<Ethnicity | null>(null);
  const [selectedSeason, setSelectedSeason] = useState<Season | null>(null);
  const [selectedPhotoType, setSelectedPhotoType] = useState<PhotoType>('single');

  const styleGuide = findStyleGuide(selectedVibe, selectedSeason);

  const handleVibeSelect = (vibe: Vibe) => {
    setSelectedVibe(vibe);
    // Reset season when vibe changes
    if (selectedSeason) {
      setSelectedSeason(null);
    }
    // Optionally reset ethnicity when vibe changes
    // Uncomment if you want ethnicity to reset:
    // if (selectedEthnicity) {
    //   setSelectedEthnicity(null);
    // }
  };

  const handleEthnicitySelect = (ethnicity: Ethnicity | null) => {
    setSelectedEthnicity(ethnicity);
  };

  const handleSeasonSelect = (season: Season) => {
    setSelectedSeason(season);
  };

  const handlePhotoTypeSelect = (photoType: PhotoType) => {
    setSelectedPhotoType(photoType);
  };

  return (
    <ThemeProvider>
      <div className="style-guide-app">
        <ThemeToggle />
        <HeroSection />
        <div className="main-content">
          <VibeSelector
            selectedVibe={selectedVibe}
            onSelectVibe={handleVibeSelect}
          />
          <EthnicitySelector
            selectedEthnicity={selectedEthnicity}
            onSelectEthnicity={handleEthnicitySelect}
            isEnabled={!!selectedVibe}
          />
          <SeasonSelector
            selectedSeason={selectedSeason}
            onSelectSeason={handleSeasonSelect}
            isEnabled={!!selectedVibe}
          />
          <PhotoTypeSelector
            selectedPhotoType={selectedPhotoType}
            onSelectPhotoType={handlePhotoTypeSelect}
            isEnabled={!!selectedVibe}
          />
          {styleGuide && (
            <ResultsDisplay
              styleGuide={styleGuide}
              vibe={selectedVibe}
              season={selectedSeason}
              photoType={selectedPhotoType}
              ethnicity={selectedEthnicity}
            />
          )}
          {styleGuide && <CTASection />}
          <UniversalRules />
          <LeadCaptureForm />
        </div>
      </div>
    </ThemeProvider>
  );
}
