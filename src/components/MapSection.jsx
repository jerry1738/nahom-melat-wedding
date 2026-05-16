import './MapSection.css';

export default function MapSection() {
  return (
    <div className="map-section">
      <div className="section-ornament">
        <span className="orn-line" />
        <span className="orn-icon">&#10087;</span>
        <span className="orn-line" />
      </div>
      <h3 className="section-title-script">Find Us Here</h3>
      <p className="section-subtitle">venue location</p>

      <div className="map-card">
        <div className="map-embed">
          <iframe
            title="Wedding Venue Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d38.7578!3d9.0054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85f0c4b1e8ab%3A0x2c4e0c8e8b0a4c0a!2sSkylight%20Hotel!5e0!3m2!1sen!2set!4v1234567890"
            width="100%"
            height="220"
            style={{ border: 0, borderRadius: '8px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="venue-info">
          <div className="venue-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--olive)" strokeWidth="1.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <div className="venue-details">
            <p className="venue-name">Skylight Hotel</p>
            <p className="venue-address">Bole, Addis Ababa, Ethiopia</p>
          </div>
        </div>

        <a
          href="https://www.google.com/maps/dir/?api=1&destination=Skylight+Hotel+Addis+Ababa+Ethiopia"
          target="_blank"
          rel="noopener noreferrer"
          className="directions-btn"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <path d="M3 11l19-9-9 19-2-8-8-2z" />
          </svg>
          <span>Get Directions</span>
        </a>
      </div>
    </div>
  );
}
