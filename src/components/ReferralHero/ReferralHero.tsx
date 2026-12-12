import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Rocket, Clock, Printer, Brain, Calendar, FileCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import './ReferralHero.css';

const FLOW_NODES = [
  { icon: Printer, label: 'Fax received', top: 8, left: 4, color: 'blue' },
  { icon: Brain, label: 'Extraction', top: 40, left: 4, color: 'blue' },
  { icon: Calendar, label: 'Staff approval', top: 72, left: 4, color: 'purple' },
  { icon: FileCheck, label: 'Booking Link', top: 88, left: 55, color: 'blue' },
  { icon: CheckCircle2, label: 'Patient books', top: 88, left: 88, color: 'green' },
];

// Connections: node index -> node index, or 'dashboard' for the central frame.
const CONNECTIONS: [number, number | 'dashboard'][] = [
  [0, 'dashboard'], // Fax received -> Dashboard
  [1, 'dashboard'], // AI Processing -> Dashboard
  [2, 'dashboard'], // Calendar Processing -> Dashboard
  [2, 3],           // Calendar Processing -> Booking Link
  [3, 4],           // Booking Link -> Confirmation
  [3, 'dashboard'], // Booking Link -> Dashboard
];

type Line = { x1: number; y1: number; x2: number; y2: number; elbow?: boolean };

export function ReferralHero() {
  const diagramRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [lines, setLines] = useState<Line[]>([]);

  useLayoutEffect(() => {
    const diagramEl = diagramRef.current;
    if (!diagramEl) return;

    const getAnchor = (el: HTMLElement, containerRect: DOMRect) => {
      const r = el.getBoundingClientRect();
      return {
        cx: r.left + r.width / 2 - containerRect.left,
        cy: r.top + r.height / 2 - containerRect.top,
        left: r.left - containerRect.left,
        right: r.right - containerRect.left,
        top: r.top - containerRect.top,
        bottom: r.bottom - containerRect.top,
      };
    };

    const measure = () => {
      const containerRect = diagramEl.getBoundingClientRect();
      setBox({ width: containerRect.width, height: containerRect.height });

      const dashboardEl = dashboardRef.current;
      if (!dashboardEl) return;

      const nextLines = CONNECTIONS.map(([fromIdx, to]) => {
        const fromEl = nodeRefs.current[fromIdx];
        if (!fromEl) return null;
        const from = getAnchor(fromEl, containerRect);

        const toEl = to === 'dashboard' ? dashboardEl : nodeRefs.current[to];
        if (!toEl) return null;
        const dest = getAnchor(toEl, containerRect);

        if (to === 'dashboard') {
          // Enter via whichever side of the dashboard faces the source node:
          // top if the source sits above it, bottom if below, else the near left/right edge.
          if (from.cy < dest.top) {
            const x2 = Math.min(Math.max(from.right + 20, dest.left + 20), dest.right - 20);
            return { x1: from.right, y1: from.cy, x2, y2: dest.top, elbow: true };
          }
          if (from.cy > dest.bottom) {
            const x2 = Math.min(Math.max(from.right + 20, dest.left + 20), dest.right - 20);
            return { x1: from.right, y1: from.cy, x2, y2: dest.bottom, elbow: true };
          }
          const x1 = from.cx < dest.cx ? from.right : from.left;
          const x2 = dest.cx < from.cx ? dest.right : dest.left;
          return { x1, y1: from.cy, x2, y2: dest.cy };
        }

        // exit/enter from whichever side faces the other node
        const x1 = from.cx < dest.cx ? from.right : from.left;
        const x2 = dest.cx < from.cx ? dest.right : dest.left;
        return { x1, y1: from.cy, x2, y2: dest.cy };
      }).filter((l): l is Line => l !== null);

      setLines(nextLines);
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(diagramEl);
    nodeRefs.current.forEach((el) => el && resizeObserver.observe(el));
    if (dashboardRef.current) resizeObserver.observe(dashboardRef.current);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section className="referral-hero">
      <div className="container">
        <Link to="/platform" className="referral-back">
          <ArrowLeft size={15} /> Back to Platform Hub
        </Link>

        <div className="referral-hero-grid">
          <div className="referral-hero-content">
            <div className="hero-badge">
              <FileText size={14} />
              <span>Referral AI</span>
            </div>

            <h1>
              The first clinic to call <span className="text-primary">wins</span> the patient.
            </h1>

            <p>
              Referral AI reads faxed and PDF requisitions — handwritten and poor-quality faxes included — and extracts
              patient demographics, the requested exam, preparation requirements, the referring physician and clinical
              notes.
            </p>
            <p>
              Your team reviews and approves each referral, then the patient gets a secure one-time booking link by
              SMS or email, with prep instructions attached. At a live Brampton clinic, referral-to-booked time fell
              from up to a business day to about five minutes.
            </p>

            <div className="referral-stats">
              <div className="referral-stat">
                <div className="referral-stat-icon">
                  <Rocket size={18} />
                </div>
                <div>
                  <p className="referral-stat-title">Book Patient</p>
                  <p className="referral-stat-sub">in 5 mins</p>
                </div>
              </div>
              <div className="referral-stat">
                <div className="referral-stat-icon">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="referral-stat-title">220 hours</p>
                  <p className="referral-stat-sub">of referral processing saved (Jun–Aug 2026)</p>
                </div>
              </div>
            </div>

            <a href="/contact" className="btn-glow">
              Book Demo <ArrowRight size={16} />
            </a>
          </div>

          <div className="referral-diagram" ref={diagramRef}>
            <div className="referral-diagram-glow"></div>

            {box.width > 0 && (
              <svg
                className="referral-connectors"
                width={box.width}
                height={box.height}
                viewBox={`0 0 ${box.width} ${box.height}`}
              >
                <defs>
                  <marker id="referral-arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                    <path d="M0,0 L6,3 L0,6 Z" fill="#93c5fd" />
                  </marker>
                </defs>
                {lines.map((l, i) => {
                  const midX = (l.x1 + l.x2) / 2;
                  const cornerRadius = 10;
                  const dy = l.y2 > l.y1 ? 1 : -1;
                  const d = l.elbow
                    ? `M${l.x1},${l.y1} L${l.x2 - cornerRadius},${l.y1} Q${l.x2},${l.y1} ${l.x2},${l.y1 + cornerRadius * dy} L${l.x2},${l.y2}`
                    : `M${l.x1},${l.y1} C${midX},${l.y1} ${midX},${l.y2} ${l.x2},${l.y2}`;
                  return (
                    <path
                      key={i}
                      d={d}
                      className="referral-connector-line"
                      markerEnd="url(#referral-arrow)"
                    />
                  );
                })}
              </svg>
            )}

            {FLOW_NODES.map((node, i) => (
              <div
                className="referral-node"
                key={node.label}
                ref={(el) => { nodeRefs.current[i] = el; }}
                style={{ top: `${node.top}%`, left: `${node.left}%` }}
              >
                <div className={`referral-node-icon referral-node-icon-${node.color}`}>
                  <node.icon size={18} />
                </div>
                <span>{node.label}</span>
              </div>
            ))}

            <div className="referral-dashboard-frame" ref={dashboardRef}>
              <img src="/referral-intake/queue-live.png" alt="HealthCo referral review queue" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
