import { useState } from 'react';
import './RSVPSection.css';

export default function RSVPSection() {
  const [formData, setFormData] = useState({ name: '', guests: '1', attending: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="rsvp-section">
      <div className="section-ornament">
        <span className="orn-line" />
        <span className="orn-icon">&#10087;</span>
        <span className="orn-line" />
      </div>
      <h3 className="section-title-script">RSVP</h3>
      <p className="section-subtitle">we'd love to hear from you</p>

      {submitted ? (
        <div className="rsvp-thank-you">
          <span className="thank-you-icon">&#10084;</span>
          <p className="thank-you-text">Thank you, {formData.name}!</p>
          <p className="thank-you-sub">We can't wait to celebrate with you.</p>
        </div>
      ) : (
        <form className="rsvp-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="rsvp-name">Your Name</label>
            <input
              id="rsvp-name"
              name="name"
              type="text"
              placeholder="Full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="rsvp-guests">Number of Guests</label>
            <select id="rsvp-guests" name="guests" value={formData.guests} onChange={handleChange}>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Will you attend?</label>
            <div className="radio-group">
              {['Joyfully Accept', 'Regretfully Decline'].map((opt) => (
                <label key={opt} className={`radio-label${formData.attending === opt ? ' selected' : ''}`}>
                  <input
                    type="radio"
                    name="attending"
                    value={opt}
                    checked={formData.attending === opt}
                    onChange={handleChange}
                    required
                  />
                  <span className="radio-custom" />
                  {opt}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="rsvp-message">Message (optional)</label>
            <textarea
              id="rsvp-message"
              name="message"
              rows="3"
              placeholder="Share your wishes..."
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="rsvp-submit">
            <span>Send RSVP</span>
          </button>
        </form>
      )}
    </div>
  );
}
