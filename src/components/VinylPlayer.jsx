import './VinylPlayer.css';

export default function VinylPlayer({ isPlaying, onToggle }) {
  return (
    <div className="vinyl-player" onClick={onToggle} role="button" aria-label="Toggle music">
      <div className={`vinyl-record${isPlaying ? ' spinning' : ''}`}>
        <div className="vinyl-grooves" />
        <div className="vinyl-center">
          <span className="vinyl-label">
            {isPlaying ? '♪' : <>CLICK<br />TO<br />LISTEN</>}
          </span>
        </div>
        <div className="vinyl-shine" />
      </div>
      <div className={`sound-waves${isPlaying ? ' active' : ''}`}>
        <span /><span /><span /><span /><span />
      </div>
    </div>
  );
}
