import type { PointerEvent } from 'react';
import BrandMark from './BrandMark';

const parallaxAllowed = '(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function movePortrait(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || !window.matchMedia(parallaxAllowed).matches) return;
  const stage = event.currentTarget;
  const bounds = stage.getBoundingClientRect();
  stage.style.setProperty('--portrait-x', ((event.clientX - bounds.left) / bounds.width - .5).toFixed(3));
  stage.style.setProperty('--portrait-y', ((event.clientY - bounds.top) / bounds.height - .5).toFixed(3));
}

function resetPortrait(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty('--portrait-x');
  event.currentTarget.style.removeProperty('--portrait-y');
}

export default function HeroPortrait() {
  return <div className="hero-portrait" onPointerMove={movePortrait} onPointerLeave={resetPortrait}>
    <div className="hero-portrait-depth">
      <BrandMark className="hero-monogram" />
      <svg className="hero-arc" viewBox="0 0 560 560" aria-hidden="true">
        <path d="M337 53 A233 233 0 0 1 508 409" pathLength={1} fill="none" stroke="currentColor" />
      </svg>
    </div>
    <div className="hero-portrait-subject">
      <img src="/hero-portrait.webp" srcSet="/hero-portrait-640.webp 640w, /hero-portrait.webp 1200w"
        sizes="(max-width: 580px) 100vw, (max-width: 900px) 480px, 53vw"
        width={1200} height={1200} fetchPriority="high" decoding="async"
        alt="Ayush Dwivedi in a white shirt and black tie with his arms crossed" />
    </div>
  </div>;
}
