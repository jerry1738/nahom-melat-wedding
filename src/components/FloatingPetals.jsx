import { useEffect, useRef } from 'react';
import './FloatingPetals.css';

export default function FloatingPetals() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    for (let i = 0; i < 18; i++) {
      const petal = document.createElement('div');
      petal.classList.add('petal');
      const size = 8 + Math.random() * 12;
      petal.style.left = Math.random() * 100 + '%';
      petal.style.animationDuration = (7 + Math.random() * 9) + 's';
      petal.style.animationDelay = (Math.random() * 12) + 's';
      petal.style.width = size + 'px';
      petal.style.height = size + 'px';
      el.appendChild(petal);
    }
    return () => { el.innerHTML = ''; };
  }, []);

  return <div className="petals-container" ref={containerRef} />;
}
