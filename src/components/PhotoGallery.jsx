import { useState } from 'react';
import './PhotoGallery.css';

const PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=400&h=500&fit=crop', alt: 'Pre-wedding 1' },
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=500&fit=crop', alt: 'Pre-wedding 2' },
  { src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&h=500&fit=crop', alt: 'Pre-wedding 3' },
  { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&h=500&fit=crop', alt: 'Pre-wedding 4' },
  { src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400&h=500&fit=crop', alt: 'Pre-wedding 5' },
  { src: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=400&h=500&fit=crop', alt: 'Pre-wedding 6' },
];

export default function PhotoGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="gallery-section">
      <div className="section-ornament">
        <span className="orn-line" />
        <span className="orn-icon">&#10087;</span>
        <span className="orn-line" />
      </div>
      <h3 className="section-title-script">Our Moments</h3>
      <p className="section-subtitle">pre-wedding memories</p>

      <div className="gallery-grid">
        {PHOTOS.map((photo, i) => (
          <div
            key={i}
            className="gallery-item"
            onClick={() => setSelected(i)}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            <div className="gallery-hover" />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelected(null)}>&times;</button>
            <img src={PHOTOS[selected].src.replace('w=400&h=500', 'w=800&h=1000')} alt={PHOTOS[selected].alt} />
            <div className="lightbox-nav">
              <button
                className="lightbox-arrow"
                onClick={() => setSelected((selected - 1 + PHOTOS.length) % PHOTOS.length)}
              >&#8592;</button>
              <span className="lightbox-count">{selected + 1} / {PHOTOS.length}</span>
              <button
                className="lightbox-arrow"
                onClick={() => setSelected((selected + 1) % PHOTOS.length)}
              >&#8594;</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
