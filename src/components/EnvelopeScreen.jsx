import WaxSeal from './WaxSeal';
import FloatingPetals from './FloatingPetals';
import './EnvelopeScreen.css';

export default function EnvelopeScreen({ isOpen, hidden, onOpen }) {
  return (
    <section className={`screen envelope-screen${hidden ? ' hidden' : ''}`}>
      <FloatingPetals />

      {/* Top floral garland decoration */}
      <div className="envelope-top-floral">
        <svg viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg">
          {/* Left branch */}
          <path d="M50 90 Q100 40 200 60" fill="none" stroke="#6b8555" strokeWidth="1.5" opacity="0.5" />
          <path d="M350 90 Q300 40 200 60" fill="none" stroke="#6b8555" strokeWidth="1.5" opacity="0.5" />
          {/* Leaves along branches */}
          <path d="M80 72 Q75 55 85 50 Q82 62 80 72Z" fill="#5a7247" opacity="0.6" />
          <path d="M110 58 Q108 40 118 36 Q114 48 110 58Z" fill="#6b8555" opacity="0.55" />
          <path d="M145 52 Q148 35 158 32 Q152 44 145 52Z" fill="#4a6238" opacity="0.5" />
          <path d="M255 52 Q252 35 242 32 Q248 44 255 52Z" fill="#4a6238" opacity="0.5" />
          <path d="M290 58 Q292 40 282 36 Q286 48 290 58Z" fill="#6b8555" opacity="0.55" />
          <path d="M320 72 Q325 55 315 50 Q318 62 320 72Z" fill="#5a7247" opacity="0.6" />
          {/* Roses */}
          <circle cx="200" cy="55" r="14" fill="#f5f0e8" opacity="0.9" />
          <circle cx="200" cy="55" r="9" fill="#faf7f2" />
          <circle cx="200" cy="55" r="5" fill="#fff" />
          <circle cx="160" cy="48" r="8" fill="#f5f0e8" opacity="0.85" />
          <circle cx="160" cy="48" r="5" fill="#fff" opacity="0.8" />
          <circle cx="240" cy="48" r="8" fill="#f5f0e8" opacity="0.85" />
          <circle cx="240" cy="48" r="5" fill="#fff" opacity="0.8" />
          {/* Small buds */}
          <circle cx="130" cy="52" r="4" fill="#f8f4ee" opacity="0.8" />
          <circle cx="270" cy="52" r="4" fill="#f8f4ee" opacity="0.8" />
          {/* Lily of the valley */}
          <ellipse cx="100" cy="62" rx="3" ry="4" fill="#fff" opacity="0.7" />
          <ellipse cx="300" cy="62" rx="3" ry="4" fill="#fff" opacity="0.7" />
          <ellipse cx="95" cy="70" rx="2.5" ry="3.5" fill="#fff" opacity="0.6" />
          <ellipse cx="305" cy="70" rx="2.5" ry="3.5" fill="#fff" opacity="0.6" />
        </svg>
      </div>

      <p className="mail-text">
        <span className="mail-script">You've Got Mail!</span>
        <span className="mail-from">From the Family</span>
      </p>

      <div className="envelope-wrapper">
        <div className={`envelope${isOpen ? ' open' : ''}`}>
          <div className="envelope-back" />
          <div className="envelope-card">
            <div className="card-peek">
              <span className="card-peek-title">Wedding Invitation</span>
              <span className="card-peek-from">from</span>
              <span className="card-peek-names">Nahom &amp; Melat</span>
            </div>
          </div>
          <div className="envelope-front" />
          <div className="envelope-flap">
            <div className="envelope-flap-inner" />
          </div>
          <div className="wax-seal" onClick={onOpen}>
            <WaxSeal />
          </div>
        </div>
      </div>

      <button className="cta-open" onClick={onOpen} aria-label="Click to open the envelope">
        <span className="cta-text">CLICK TO OPEN</span>
        <span className="cta-pulse" />
      </button>

      {/* Bottom floral accent */}
      <div className="envelope-bottom-floral">
        <svg viewBox="0 0 300 60" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 30 Q75 10 150 30 Q225 50 300 30" fill="none" stroke="#6b8555" strokeWidth="1" opacity="0.3" />
          <path d="M50 28 Q48 18 55 15 Q52 22 50 28Z" fill="#5a7247" opacity="0.4" />
          <path d="M250 28 Q252 18 245 15 Q248 22 250 28Z" fill="#5a7247" opacity="0.4" />
          <circle cx="150" cy="28" r="6" fill="#f5f0e8" opacity="0.6" />
          <circle cx="150" cy="28" r="3.5" fill="#fff" opacity="0.5" />
          <circle cx="110" cy="22" r="3" fill="#f8f4ee" opacity="0.5" />
          <circle cx="190" cy="22" r="3" fill="#f8f4ee" opacity="0.5" />
        </svg>
      </div>
    </section>
  );
}
