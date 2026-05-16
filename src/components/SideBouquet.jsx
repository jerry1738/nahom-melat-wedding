import './SideBouquet.css';

export default function SideBouquet() {
  return (
    <div className="side-bouquet">
      <svg viewBox="0 0 120 500" xmlns="http://www.w3.org/2000/svg">
        {/* Ribbon */}
        <path d="M60 200 Q55 250 58 300 Q62 350 55 400 Q50 430 52 480 Q54 500 48 520" fill="none" stroke="#e8ddd0" strokeWidth="4" opacity="0.7" />
        <path d="M62 200 Q58 250 62 300 Q66 350 60 400 Q55 430 58 480 Q62 500 55 520" fill="none" stroke="#f0e8da" strokeWidth="3" opacity="0.5" />
        {/* Large roses */}
        <circle cx="55" cy="80" r="28" fill="#f5f0e8" />
        <circle cx="55" cy="80" r="20" fill="#faf7f2" />
        <circle cx="55" cy="80" r="12" fill="#fff" />
        <path d="M42 72 Q55 58 68 72 Q55 65 42 72Z" fill="#ede7db" opacity="0.6" />
        <path d="M38 85 Q55 70 72 85 Q55 78 38 85Z" fill="#ede7db" opacity="0.5" />
        <circle cx="30" cy="130" r="22" fill="#f5f0e8" />
        <circle cx="30" cy="130" r="15" fill="#faf7f2" />
        <circle cx="30" cy="130" r="8" fill="#fff" />
        <circle cx="70" cy="140" r="18" fill="#f8f4ee" />
        <circle cx="70" cy="140" r="12" fill="#faf7f2" />
        <circle cx="70" cy="140" r="6" fill="#fff" />
        {/* Small buds */}
        <circle cx="80" cy="95" r="8" fill="#f8f4ee" opacity="0.85" />
        <circle cx="20" cy="60" r="10" fill="#f5f0e8" opacity="0.9" />
        <circle cx="20" cy="60" r="6" fill="#fff" opacity="0.8" />
        <circle cx="45" cy="170" r="7" fill="#f8f4ee" opacity="0.8" />
        {/* Leaves */}
        <path d="M85 75 Q100 55 95 35 Q90 55 85 75Z" fill="#5a7247" opacity="0.65" />
        <path d="M10 100 Q-5 80 0 55 Q5 78 10 100Z" fill="#6b8555" opacity="0.55" />
        <path d="M15 155 Q0 140 5 115 Q10 138 15 155Z" fill="#4a6238" opacity="0.6" />
        <path d="M85 130 Q100 115 95 90 Q90 112 85 130Z" fill="#5a7247" opacity="0.5" />
        <path d="M50 195 Q40 175 45 155 Q48 173 50 195Z" fill="#6b8555" opacity="0.55" />
        {/* Lily of the valley */}
        <path d="M90 110 Q105 85 100 50" fill="none" stroke="#6b8555" strokeWidth="1.2" opacity="0.5" />
        <ellipse cx="102" cy="55" rx="4" ry="5" fill="#fff" opacity="0.8" />
        <ellipse cx="100" cy="65" rx="4" ry="5" fill="#fff" opacity="0.75" />
        <ellipse cx="98" cy="75" rx="3.5" ry="4.5" fill="#fff" opacity="0.7" />
        <ellipse cx="96" cy="85" rx="3" ry="4" fill="#fff" opacity="0.6" />
        <ellipse cx="94" cy="95" rx="3" ry="3.5" fill="#fff" opacity="0.55" />
      </svg>
    </div>
  );
}
