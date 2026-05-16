import { useEffect, useRef } from 'react';
import './ThankYou.css';

export default function ThankYou() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="thankyou-section" ref={sectionRef}>
      {/* Top floral divider */}
      <div className="thankyou-floral">
        <svg viewBox="0 0 300 80" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 60 Q80 20 150 40 Q220 20 270 60" fill="none" stroke="#6b8555" strokeWidth="1.2" opacity="0.4" />
          <path d="M80 38 Q78 25 85 20 Q82 28 80 38Z" fill="#5a7247" opacity="0.5" />
          <path d="M220 38 Q222 25 215 20 Q218 28 220 38Z" fill="#5a7247" opacity="0.5" />
          <circle cx="150" cy="35" r="10" fill="#f5f0e8" opacity="0.8" />
          <circle cx="150" cy="35" r="6.5" fill="#faf7f2" opacity="0.9" />
          <circle cx="150" cy="35" r="3.5" fill="#fff" />
          <circle cx="120" cy="32" r="5" fill="#f8f4ee" opacity="0.7" />
          <circle cx="120" cy="32" r="3" fill="#fff" opacity="0.6" />
          <circle cx="180" cy="32" r="5" fill="#f8f4ee" opacity="0.7" />
          <circle cx="180" cy="32" r="3" fill="#fff" opacity="0.6" />
          <ellipse cx="100" cy="38" rx="3" ry="4" fill="#fff" opacity="0.5" />
          <ellipse cx="200" cy="38" rx="3" ry="4" fill="#fff" opacity="0.5" />
          <path d="M140 30 Q135 18 142 12 Q138 22 140 30Z" fill="#4a6238" opacity="0.45" />
          <path d="M160 30 Q165 18 158 12 Q162 22 160 30Z" fill="#4a6238" opacity="0.45" />
        </svg>
      </div>

      <div className="thankyou-content">
        <p className="thankyou-pre">We are so grateful</p>
        <h3 className="thankyou-title">Thank You</h3>
        <p className="thankyou-subtitle">for being part of our journey</p>

        <div className="thankyou-hearts">
          <span className="floating-heart" style={{ animationDelay: '0s' }}>♥</span>
          <span className="floating-heart" style={{ animationDelay: '0.5s' }}>♥</span>
          <span className="floating-heart lg" style={{ animationDelay: '0.25s' }}>♥</span>
          <span className="floating-heart" style={{ animationDelay: '0.75s' }}>♥</span>
          <span className="floating-heart" style={{ animationDelay: '0.4s' }}>♥</span>
        </div>

        <p className="thankyou-message">
          Your presence makes our celebration complete. We can't wait to share
          this beautiful chapter of our lives with you.
        </p>

        <div className="thankyou-names">
          <span className="thankyou-n">Nahom</span>
          <span className="thankyou-amp">&amp;</span>
          <span className="thankyou-m">Melat</span>
        </div>

        <p className="thankyou-date">28 · 06 · 2026</p>
      </div>

      {/* Bottom floral */}
      <div className="thankyou-floral bottom">
        <svg viewBox="0 0 300 50" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 25 Q75 8 150 25 Q225 42 300 25" fill="none" stroke="#6b8555" strokeWidth="0.8" opacity="0.3" />
          <circle cx="150" cy="23" r="4" fill="#f5f0e8" opacity="0.5" />
          <circle cx="150" cy="23" r="2.5" fill="#fff" opacity="0.4" />
        </svg>
      </div>
    </div>
  );
}
