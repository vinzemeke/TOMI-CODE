import { UNIVERSAL_RULES } from '../data/styleGuideData';
import './UniversalRules.css';

export default function UniversalRules() {
  return (
    <section className="universal-rules">
      <h2 className="rules-title">Universal Style Rules</h2>
      <div className="rules-list">
        {UNIVERSAL_RULES.map((rule, index) => (
          <div key={index} className="rule-item">
            <h3 className="rule-name">{rule.rule}</h3>
            <p className="rule-description">{rule.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
