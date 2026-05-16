import './Calendar.css';

const YEAR = 2026;
const MONTH = 5; // June (0-indexed)
const WEDDING_DAY = 28;
const DAY_NAMES = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export default function Calendar() {
  const firstDay = new Date(YEAR, MONTH, 1).getDay();
  const daysInMonth = new Date(YEAR, MONTH + 1, 0).getDate();
  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="calendar-section">
      <div className="section-ornament">
        <span className="orn-line" />
        <span className="orn-icon">&#10087;</span>
        <span className="orn-line" />
      </div>
      <h3 className="section-title-script">June 2026</h3>
      <p className="section-subtitle">mark your calendar</p>

      <div className="calendar-card">
        <div className="calendar-header-row">
          {DAY_NAMES.map((d) => (
            <span key={d} className="cal-day-name">{d}</span>
          ))}
        </div>
        <div className="calendar-grid">
          {blanks.map((b) => (
            <span key={`b-${b}`} className="cal-cell blank" />
          ))}
          {days.map((d) => (
            <span
              key={d}
              className={`cal-cell${d === WEDDING_DAY ? ' wedding-day' : ''}`}
            >
              {d}
              {d === WEDDING_DAY && (
                <svg className="heart-mark" viewBox="0 0 24 24" fill="var(--olive)" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
