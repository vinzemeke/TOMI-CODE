import { useState } from 'react';
import { CONVERSION_ELEMENTS } from '../data/styleGuideData';
import './LeadCaptureForm.css';

export default function LeadCaptureForm() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    // TODO: Integrate with backend API
    console.log('Email submitted:', email);
    setIsSubmitted(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail('');
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="lead-capture-form success">
        <p className="success-message">
          ✓ Thank you! Check your email for the Style Guide PDF.
        </p>
      </div>
    );
  }

  return (
    <form className="lead-capture-form" onSubmit={handleSubmit}>
      <p className="lead-magnet-text">{CONVERSION_ELEMENTS.lead_magnet}</p>
      <div className="form-group">
        <input
          type="email"
          className={`email-input ${error ? 'error' : ''}`}
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          aria-label="Email address"
          aria-invalid={!!error}
          aria-describedby={error ? 'email-error' : undefined}
        />
        {error && (
          <span id="email-error" className="error-message" role="alert">
            {error}
          </span>
        )}
      </div>
      <button type="submit" className="download-button">
        Download Style Guide PDF
      </button>
    </form>
  );
}
