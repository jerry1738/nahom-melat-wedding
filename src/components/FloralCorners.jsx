import './FloralCorners.css';

function FloralSVG() {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g opacity="0.85">
        <path d="M10 190 Q30 160 20 130 Q40 150 50 120 Q45 155 30 170Z" fill="#5a7247" opacity="0.6" />
        <path d="M5 180 Q20 150 15 120 Q35 140 40 110 Q38 148 22 165Z" fill="#6b8555" opacity="0.5" />
        <path d="M25 185 Q50 150 45 115 Q60 135 70 105 Q65 145 45 170Z" fill="#4a6238" opacity="0.55" />
        <circle cx="35" cy="105" r="18" fill="#f5f0e8" opacity="0.9" />
        <circle cx="35" cy="105" r="12" fill="#faf7f2" opacity="0.9" />
        <path d="M28 100 Q35 90 42 100 Q35 95 28 100Z" fill="#ede7db" opacity="0.7" />
        <path d="M25 108 Q35 98 45 108 Q35 103 25 108Z" fill="#ede7db" opacity="0.6" />
        <circle cx="55" cy="90" r="6" fill="#f8f4ee" opacity="0.8" />
        <circle cx="15" cy="115" r="8" fill="#f5f0e8" opacity="0.85" />
        <circle cx="15" cy="115" r="5" fill="#faf7f2" />
        <path d="M60 85 Q70 60 65 30" fill="none" stroke="#6b8555" strokeWidth="1.5" opacity="0.6" />
        <ellipse cx="68" cy="35" rx="4" ry="5" fill="#fff" opacity="0.8" />
        <ellipse cx="65" cy="45" rx="4" ry="5" fill="#fff" opacity="0.75" />
        <ellipse cx="63" cy="55" rx="3.5" ry="4.5" fill="#fff" opacity="0.7" />
        <ellipse cx="67" cy="65" rx="3" ry="4" fill="#fff" opacity="0.65" />
      </g>
    </svg>
  );
}

export default function FloralCorners() {
  return (
    <>
      <div className="floral-corner floral-top-left"><FloralSVG /></div>
      <div className="floral-corner floral-top-right"><FloralSVG /></div>
      <div className="floral-corner floral-bottom-left"><FloralSVG /></div>
      <div className="floral-corner floral-bottom-right"><FloralSVG /></div>
    </>
  );
}
