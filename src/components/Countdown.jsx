import { useState, useEffect } from 'react';
import './Countdown.css';

const WEDDING_DATE = new Date('2026-06-28T14:00:00');

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown-section">
      <div className="section-ornament">
        <span className="orn-line" />
        <span className="orn-icon">&#10087;</span>
        <span className="orn-line" />
      </div>
      <h3 className="section-title-script">Counting Down</h3>
      <p className="section-subtitle">to our special day</p>

      <div className="countdown-grid">
        {[
          { value: timeLeft.days, label: 'Days' },
          { value: timeLeft.hours, label: 'Hours' },
          { value: timeLeft.minutes, label: 'Minutes' },
          { value: timeLeft.seconds, label: 'Seconds' },
        ].map((item) => (
          <div className="countdown-tile" key={item.label}>
            <span className="countdown-value">{String(item.value).padStart(2, '0')}</span>
            <span className="countdown-label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function getTimeLeft() {
  const now = new Date();
  const diff = Math.max(0, WEDDING_DATE - now);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}
