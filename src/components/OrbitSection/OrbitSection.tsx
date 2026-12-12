import { useEffect, useRef, useState } from 'react';
import { Mic, FileText, Globe, Brain, MessageSquare, Tablet, Database, Share2 } from 'lucide-react';
import './OrbitSection.css';

// Two rings, matching the verified live-site behavior: outer ring of 6
// spins clockwise ("normal"), inner ring of 3 spins anticlockwise
// ("reverse") and faster — the innermost decorative ring stays empty.
const OUTER_THIRD_DURATION= 50
const OUTER_DURATION = 32;
// const INNER_DURATION = 18;

const OUTER_NODES = [
  { icon: Globe, label: 'Online Booking', accent: '#0ea5e9', delay: -OUTER_DURATION * (1 / 5) },
  { icon: Brain, label: 'Intelligent Calendar', accent: '#2d6bff', delay: -OUTER_DURATION * (2 / 5) },
  { icon: FileText, label: 'Referral AI', accent: '#f59e0b', delay: -OUTER_DURATION * (3 / 5) },
  { icon: Share2, label: 'ReferralCo', accent: '#14b8a6', delay: -OUTER_DURATION * (4 / 5) },
  { icon: MessageSquare, label: 'Communication Suite', accent: '#ec4899', delay: -OUTER_DURATION * (5 / 5) },
];

const OUTER_THIRD_NODES = [
  { icon: Tablet, label: 'Self Check-in Kiosk', accent: '#2d6bff', delay: 0 },
  { icon: Mic, label: 'Voice AI', accent: '#2d6bff', delay: -OUTER_THIRD_DURATION * (1 / 3) },
  { icon: Database, label: 'Velox RIS Sync', accent: '#6366f1', delay: -OUTER_THIRD_DURATION * (2 / 3) },
];

const STATS = [
  { value: '8 modules', label: 'on one rules engine' },
  { value: '24/7', label: 'booking coverage' },
  { value: '1', label: 'human check on every referral' },
];

// The diagram box is 680px (vs. the reference's fixed 800px canvas), so
// radii are scaled by the same 0.85 ratio: 280px→238px, 170px→145px.
//
// Each node travels along a CSS motion path sized to its radius;
// offset-rotate: 0deg structurally guarantees the pill stays upright
// (no fragile dual-animation rotation cancellation to keep in sync).
function OrbitNode({
  icon: Icon,
  label,
  accent,
  delay,
  duration,
  radiusPx,
  direction,
}: {
  icon: typeof Mic;
  label: string;
  accent: string;
  delay: number;
  duration: number;
  radiusPx: number;
  direction: 'normal' | 'reverse';
}) {
  return (
    <div
      className="orbit-node"
      style={{
        offsetPath: `circle(${radiusPx}px at center)`,
        animation: `orbit-travel ${duration}s linear ${delay}s infinite ${direction}`,
      }}
    >
      <div className="orbit-pill-group">
        <div className="orbit-pill-glow" style={{ backgroundColor: accent }}></div>
        <div className="orbit-pill">
          <Icon size={16} style={{ color: accent }} />
          <span>{label}</span>
          <span className="orbit-dot" style={{ backgroundColor: accent, boxShadow: `0 0 10px ${accent}` }}></span>
        </div>
      </div>
    </div>
  );
}

// Radii below are tuned against a 680px-wide diagram box (see comment
// above OrbitNode). Scaled proportionally to whatever width the box
// actually renders at, so the orbit paths stay correct at any viewport.
// Below 500px the pills take up proportionally more room than at full
// size, so a slightly tighter ratio keeps them from clipping the edges.
const OUTER_RADIUS_RATIO = 238 / 680;
const OUTER_THIRD_RADIUS_RATIO = 280 / 680;
const OUTER_RADIUS_RATIO_COMPACT = 0.29;
const OUTER_THIRD_RADIUS_RATIO_COMPACT = 0.33;

export function OrbitSection() {
  const diagramRef = useRef<HTMLDivElement>(null);
  const [diagramWidth, setDiagramWidth] = useState(680);

  useEffect(() => {
    const el = diagramRef.current;
    if (!el) return;

    const measure = () => setDiagramWidth(el.getBoundingClientRect().width);
    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(el);
    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section className="orbit-section">
      <div className="orbit-glow orbit-glow-1"></div>
      <div className="orbit-glow orbit-glow-2"></div>

      <div className="container-sm orbit-header">
        <span className="orbit-tag">« THE ROUTINE RUNS ITSELF »</span>
        <h2>
          Your team stays <span className="text-primary">on</span><br />
          <span className="text-primary">patients</span>
        </h2>
        <p>
          HealthCo doesn't just record what happened — it takes the next step. The routine work is handled automatically; your team reviews referrals, takes escalated calls and makes the judgement calls.
        </p>
      </div>

      <div className="orbit-diagram" ref={diagramRef}>
        <svg className="orbit-svg" viewBox="0 0 800 800">
          <defs>
            <radialGradient id="orbit-glow-fill" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2D6BFF" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#2D6BFF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="400" cy="400" r="295" fill="url(#orbit-glow-fill)" />
          <circle cx="400" cy="400" r="380" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
          <circle cx="400" cy="400" r="330" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          <circle cx="400" cy="400" r="280" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
          <circle cx="400" cy="400" r="170" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
          <circle cx="400" cy="400" r="72" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        </svg>

        <div className="orbit-core">
          <div className="orbit-core-glass">
            <div className="orbit-core-inner">
              <img src="/favicon.png" alt="HealthCo" />
            </div>
            <div className="orbit-core-spinner"></div>
          </div>
        </div>

        {OUTER_NODES.map((node) => (
          <OrbitNode key={node.label} {...node} duration={OUTER_DURATION} radiusPx={diagramWidth * (diagramWidth < 500 ? OUTER_RADIUS_RATIO_COMPACT : OUTER_RADIUS_RATIO)} direction="normal" />
        ))}

        {OUTER_THIRD_NODES.map((node) => (
          <OrbitNode key={node.label} {...node} duration={OUTER_THIRD_DURATION} radiusPx={diagramWidth * (diagramWidth < 500 ? OUTER_THIRD_RADIUS_RATIO_COMPACT : OUTER_THIRD_RADIUS_RATIO)} direction="reverse" />
        ))}
      </div>

      <div className="container-sm orbit-stats">
        {STATS.map((s) => (
          <div className="orbit-stat" key={s.label}>
            <p className="orbit-stat-value">{s.value}</p>
            <p className="orbit-stat-label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
