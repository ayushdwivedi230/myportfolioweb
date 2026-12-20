const stages = [
  { x: 107, label: 'Validate', path: 'M-13 0l8 8 18-18' },
  { x: 241, label: 'Reserve', path: 'M-15-8 0-16l15 8v16L0 16l-15-8ZM-15-8 0 0l15-8M0 0v16' },
  { x: 375, label: 'Screen', path: 'M0-17 14-11v10C14 7 7 13 0 17-7 13-14 7-14-1v-10Z M-6 0l4 4 8-9' },
  { x: 509, label: 'Price', path: 'M-13-12H0l14 14L2 14-13-1Z M-6-6h.1' },
  { x: 643, label: 'Dispatch', path: 'M-17 8v-19H4V8M4-5h9l7 8v5H4M-17 8h4m7 0H9m7 0h4M-13 8a4 4 0 1 0 8 0m14 0a4 4 0 1 0 8 0' },
];

export default function OrderFlowArtwork() {
  return <figure className="project-art art-orchestration orderflow-art">
    <svg viewBox="0 0 750 420" aria-hidden="true">
      <defs>
        <linearGradient id="orderflow-surface" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#38221a" /><stop offset="1" stopColor="#151211" />
        </linearGradient>
        <pattern id="orderflow-grid" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0v25" fill="none" stroke="#f9a675" strokeOpacity=".12" />
        </pattern>
        <marker id="orderflow-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="m1 1 5 3-5 3" fill="none" stroke="#ffaf79" />
        </marker>
      </defs>
      <rect width="750" height="420" fill="url(#orderflow-surface)" />
      <rect width="750" height="420" fill="url(#orderflow-grid)" />
      <rect x="34" y="32" width="682" height="356" rx="14" fill="#201916" stroke="#be7858" strokeOpacity=".55" />
      <path d="M34 111h682" stroke="#be7858" strokeOpacity=".4" />
      <text className="orderflow-title" x="59" y="81">OrderFlow</text>
      <text className="orderflow-label" x="686" y="80" textAnchor="end">FULFILLMENT PIPELINE</text>
      <g fill="none" stroke="#ffaf79" strokeWidth="1.6" markerEnd="url(#orderflow-arrow)">
        {stages.slice(0, -1).map(stage => <path key={stage.x} d={`M${stage.x + 42} 190h48`} />)}
        <path d="M375 232v65" strokeDasharray="4 5" />
      </g>
      {stages.map(stage => <g key={stage.label}>
        <rect x={stage.x - 36} y="154" width="72" height="72" rx="12" fill={stage.label === 'Screen' ? '#633521' : '#34241d'} stroke="#c98a65" />
        <path d={stage.path} transform={`translate(${stage.x} 190)`} fill="none" stroke="#ffbb92" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x={stage.x} y="256" textAnchor="middle">{stage.label}</text>
      </g>)}
      <rect x="242" y="301" width="266" height="52" rx="9" fill="#3a251d" stroke="#ae7051" />
      <text x="375" y="333" textAnchor="middle">Review &amp; release inventory</text>
    </svg>
    <figcaption>OrderFlow architecture illustration</figcaption>
  </figure>;
}
