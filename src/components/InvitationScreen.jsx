import FloralCorners from './FloralCorners';
import SideBouquet from './SideBouquet';
import Countdown from './Countdown';
import Calendar from './Calendar';
import PhotoGallery from './PhotoGallery';
import RSVPSection from './RSVPSection';
import MapSection from './MapSection';
import ThankYou from './ThankYou';
import './InvitationScreen.css';

export default function InvitationScreen({ onBack }) {
  return (
    <section className="screen invitation-screen visible">
      <div className="card-container">
        {/* Lace border */}
        <div className="lace-border" />

        {/* SVG floral corners */}
        <FloralCorners />

        {/* Left side cascading bouquet */}
        <SideBouquet />

        {/* Card content */}
        <div className="card-content">
          {/* Header */}
          <div className="card-header anim-fade-up" style={{ animationDelay: '0.3s' }}>
            <p className="save-the">Save our</p>
            <h1 className="date-word">DATE</h1>
            <div className="date-divider">
              <span className="divider-line" />
              <span className="divider-leaf">&#10087;</span>
              <span className="divider-line" />
            </div>
            <p className="wedding-date">28 JUNE 2026</p>
          </div>

          {/* Couple names */}
          <h2 className="couple-names anim-fade-up" style={{ animationDelay: '0.6s' }}>
            Nahom <span className="amp">&amp;</span> Melat
          </h2>

          {/* Couple photo */}
          <div className="photo-section anim-fade-up" style={{ animationDelay: '0.9s' }}>
            <div className="photo-frame">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=750&fit=crop&crop=faces"
                alt="Nahom and Melat"
                className="couple-photo"
                loading="lazy"
              />
              <div className="photo-overlay" />
            </div>
          </div>

          {/* Countdown */}
          <div className="anim-fade-up" style={{ animationDelay: '1.1s' }}>
            <Countdown />
          </div>

          {/* Calendar */}
          <div className="anim-fade-up" style={{ animationDelay: '1.3s' }}>
            <Calendar />
          </div>

          {/* Details */}
          <div className="details-section anim-fade-up" style={{ animationDelay: '1.4s' }}>
            <div className="details-divider">
              <svg viewBox="0 0 200 20" className="ornament-svg">
                <path d="M0 10 Q25 0 50 10 Q75 20 100 10 Q125 0 150 10 Q175 20 200 10" fill="none" stroke="#4a5d3a" strokeWidth="0.8" opacity="0.4" />
                <circle cx="100" cy="10" r="3" fill="#4a5d3a" opacity="0.3" />
              </svg>
            </div>
            <p className="event-date-location">28. 06. 2026 &nbsp;|&nbsp; SKYLIGHT HOTEL, ADDIS ABABA</p>
            <p className="invitation-follow">Formal invitation to follow...</p>
          </div>

          {/* Pre-wedding Photos */}
          <PhotoGallery />

          {/* Map */}
          <MapSection />

          {/* RSVP */}
          <RSVPSection />

          {/* Thank You */}
          <ThankYou />

          {/* Footer */}
          <div className="footer-info">
            <p className="contact-text">For any questions, please contact us at:</p>
            <a href="mailto:chamberlainwedding@gmail.com" className="contact-email">chamberlainwedding@gmail.com</a>
            <p className="with-love">With love, Nahom &amp; Melat</p>
          </div>

          <button className="back-link" onClick={onBack}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="back-arrow">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>BACK TO ENVELOPE</span>
          </button>
        </div>
      </div>
    </section>
  );
}
