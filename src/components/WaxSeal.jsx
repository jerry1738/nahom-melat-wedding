export default function WaxSeal() {
  return (
    <svg viewBox="0 0 100 100" className="seal-svg" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="sealShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="rgba(0,0,0,0.3)" />
        </filter>
      </defs>
      <path
        d="M50 5 Q58 12 65 8 Q72 4 75 12 Q78 20 85 18 Q92 16 92 24 Q92 32 98 35 Q104 38 100 45 Q96 52 100 58 Q104 64 98 68 Q92 72 92 80 Q92 88 85 86 Q78 84 75 92 Q72 100 65 96 Q58 92 50 98 Q42 92 35 96 Q28 100 25 92 Q22 84 15 86 Q8 88 8 80 Q8 72 2 68 Q-4 64 0 58 Q4 52 0 45 Q-4 38 2 35 Q8 32 8 24 Q8 16 15 18 Q22 20 25 12 Q28 4 35 8 Q42 12 50 5Z"
        fill="#f5f0e8" stroke="#e8ddd0" strokeWidth="0.5" filter="url(#sealShadow)"
      />
      <text x="50" y="42" textAnchor="middle" fontFamily="'Great Vibes', cursive" fontSize="16" fill="#4a5d3a" opacity="0.9">N</text>
      <text x="50" y="56" textAnchor="middle" fontFamily="'Josefin Sans', sans-serif" fontSize="8" fill="#4a5d3a" letterSpacing="1" opacity="0.7">&amp;</text>
      <text x="50" y="72" textAnchor="middle" fontFamily="'Great Vibes', cursive" fontSize="16" fill="#4a5d3a" opacity="0.9">M</text>
    </svg>
  );
}
