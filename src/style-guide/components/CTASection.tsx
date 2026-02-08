import { CONVERSION_ELEMENTS } from '../data/styleGuideData';
import './CTASection.css';

export default function CTASection() {
  return (
    <section className="cta-section">
      <button className="cta-primary" type="button">
        {CONVERSION_ELEMENTS.cta_primary}
      </button>
      <a href="#portfolio" className="cta-secondary">
        {CONVERSION_ELEMENTS.cta_secondary}
      </a>
    </section>
  );
}
